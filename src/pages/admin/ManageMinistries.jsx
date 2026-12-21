
import { useEffect, useState } from 'react'
import {
  getMinistries,
  createMinistry,
  updateMinistry,
  setMinistryPublished,
  deleteMinistry,
} from '../../services/ministries'
import './ManageMinistries.css'

const emptyForm = {
  name: '',
  slug: '',
  description: '',
  leader: '',
  meetingDays: '',
  meetingTime: '',
  phone: '',
  email: '',
}

function createSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function ManageMinistries() {
  const [ministries, setMinistries] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function loadMinistries() {
    try {
      const data = await getMinistries()
      setMinistries(data)
    } catch (err) {
      console.error('Unable to load ministries:', err)
      setError('Unable to load ministries.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
  let isMounted = true

  getMinistries()
    .then((data) => {
      if (isMounted) {
        setMinistries(data)
      }
    })
    .catch((err) => {
      console.error('Unable to load ministries:', err)

      if (isMounted) {
        setError('Unable to load ministries.')
      }
    })
    .finally(() => {
      if (isMounted) {
        setLoading(false)
      }
    })

  return () => {
    isMounted = false
  }
}, [])

  function handleChange(event) {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
  }

  function handleEdit(ministry) {
    setForm({
      name: ministry.name || '',
      slug: ministry.slug || '',
      description: ministry.description || '',
      leader: ministry.leader || '',
      meetingDays: ministry.meetingDays || '',
      meetingTime: ministry.meetingTime || '',
      phone: ministry.phone || '',
      email: ministry.email || '',
    })

    setEditingId(ministry.id)
    setMessage('')
    setError('')

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setSaving(true)
    setMessage('')
    setError('')

    const ministryData = {
      ...form,
      name: form.name.trim(),
      slug: createSlug(form.slug || form.name),
      description: form.description.trim(),
    }

    try {
      if (editingId) {
        await updateMinistry(editingId, ministryData)
        setMessage('Ministry updated successfully.')
      } else {
        await createMinistry(ministryData)
        setMessage('Ministry created successfully. Publish it when ready.')
      }

      resetForm()
      await loadMinistries()
    } catch (err) {
      console.error('Unable to save ministry:', err)
      setError('Unable to save ministry. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  async function handlePublish(ministry) {
    setError('')
    setMessage('')

    try {
      await setMinistryPublished(ministry.id, !ministry.published)
      setMessage(
        ministry.published
          ? 'Ministry unpublished successfully.'
          : 'Ministry published successfully.'
      )
      await loadMinistries()
    } catch (err) {
      console.error('Unable to update ministry status:', err)
      setError('Unable to update ministry status.')
    }
  }

  async function handleDelete(ministry) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${ministry.name}"? This cannot be undone.`
    )

    if (!confirmed) return

    setError('')
    setMessage('')

    try {
      await deleteMinistry(ministry.id)

      setMessage('Ministry deleted successfully.')

      if (editingId === ministry.id) {
        resetForm()
      }

      await loadMinistries()
    } catch (err) {
      console.error('Unable to delete ministry:', err)
      setError('Unable to delete ministry.')
    }
  }

  return (
    <div className="manage-ministries">

      <div className="manage-ministries-header">
        <div>
          <span>CHURCH CONTENT MANAGEMENT</span>
          <h1>Manage Ministries</h1>
          <p>Add, update and manage your church ministries.</p>
        </div>
      </div>

      {message && (
        <div className="ministry-admin-message">
          {message}
        </div>
      )}

      {error && (
        <div className="ministry-admin-error">
          {error}
        </div>
      )}

      <section className="ministry-form-section">
        <h2>{editingId ? 'Edit Ministry' : 'Add a Ministry'}</h2>

        <form onSubmit={handleSubmit} className="ministry-form">

          <div className="ministry-form-grid">

            <label>
              Ministry Name *
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Youth Ministry"
                required
              />
            </label>

            <label>
              URL Slug
              <input
                type="text"
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="e.g. youth-ministry"
              />
              <small>Leave blank to generate it from the ministry name.</small>
            </label>

            <label>
              Ministry Leader
              <input
                type="text"
                name="leader"
                value={form.leader}
                onChange={handleChange}
                placeholder="Leader's name"
              />
            </label>

            <label>
              Meeting Days
              <input
                type="text"
                name="meetingDays"
                value={form.meetingDays}
                onChange={handleChange}
                placeholder="e.g. Every Saturday"
              />
            </label>

            <label>
              Meeting Time
              <input
                type="text"
                name="meetingTime"
                value={form.meetingTime}
                onChange={handleChange}
                placeholder="e.g. 2:00 PM"
              />
            </label>

            <label>
              Contact Phone
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone number"
              />
            </label>

            <label>
              Contact Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email address"
              />
            </label>

          </div>

          <label className="ministry-description-field">
            Ministry Description *
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="5"
              placeholder="Describe this ministry and its purpose..."
              required
            />
          </label>

          <div className="ministry-form-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Update Ministry'
                  : 'Add Ministry'}
            </button>

            {editingId && (
              <button
                type="button"
                className="ministry-cancel-button"
                onClick={resetForm}
              >
                Cancel Editing
              </button>
            )}
          </div>

        </form>
      </section>

      <section className="ministry-list-section">
        <div className="ministry-list-heading">
          <h2>Existing Ministries</h2>
          <span>{ministries.length} ministries</span>
        </div>

        {loading ? (
          <p>Loading ministries...</p>
        ) : ministries.length === 0 ? (
          <div className="ministry-empty-state">
            <h3>No ministries added yet</h3>
            <p>Use the form above to add your first ministry.</p>
          </div>
        ) : (
          <div className="ministry-admin-list">
            {ministries.map((ministry) => (
              <article className="ministry-admin-card" key={ministry.id}>
                <div className="ministry-admin-card-info">
                  <h3>{ministry.name}</h3>
                  <p>{ministry.description}</p>

                  <span>
                    Leader: {ministry.leader || 'Not specified'}
                  </span>
                </div>

                <div className="ministry-admin-card-actions">
                  <span
                    className={
                      ministry.published
                        ? 'ministry-status published'
                        : 'ministry-status draft'
                    }
                  >
                    {ministry.published ? 'Published' : 'Draft'}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleEdit(ministry)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePublish(ministry)}
                  >
                    {ministry.published ? 'Unpublish' : 'Publish'}
                  </button>

                  <button
                    type="button"
                    className="ministry-delete-button"
                    onClick={() => handleDelete(ministry)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

    </div>
  )
}

export default ManageMinistries
