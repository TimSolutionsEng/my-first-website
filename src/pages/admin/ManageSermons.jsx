
import { useEffect, useState } from 'react'
import {
  getSermons,
  createSermon,
  updateSermon,
  setSermonPublished,
  deleteSermon,
} from '../../services/sermons'
import './ManageSermons.css'

const initialForm = {
  title: '',
  preacher: '',
  date: '',
  verses: '',
  keyPoints: '',
  summary: '',
}

function ManageSermons() {
  const [sermons, setSermons] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    let isMounted = true

    getSermons()
      .then((data) => {
        if (isMounted) setSermons(data)
      })
      .catch((error) => {
        console.error('Unable to load sermons:', error)
        if (isMounted) {
          setError('Unable to load sermons. Please try again.')
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  async function loadSermons() {
    const data = await getSermons()
    setSermons(data)
  }

  function handleChange(event) {
    const { name, value } = event.target

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }))
  }

  function resetForm() {
    setForm(initialForm)
    setEditingId(null)
    setError('')
  }

  function handleEdit(sermon) {
    setForm({
      title: sermon.title || '',
      preacher: sermon.preacher || '',
      date: sermon.date || '',
      verses: Array.isArray(sermon.verses)
        ? sermon.verses.join('\n')
        : '',
      keyPoints: Array.isArray(sermon.keyPoints)
        ? sermon.keyPoints.join('\n')
        : '',
      summary: sermon.summary || '',
    })

    setEditingId(sermon.id)
    setError('')
    setSuccess('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setSuccess('')

    if (
      !form.title.trim()
      || !form.preacher.trim()
      || !form.date
      || !form.verses.trim()
      || !form.keyPoints.trim()
      || !form.summary.trim()
    ) {
      setError('Please complete all sermon fields.')
      return
    }

    const sermonData = {
      title: form.title.trim(),
      preacher: form.preacher.trim(),
      date: form.date,
      verses: form.verses
        .split('\n')
        .map((verse) => verse.trim())
        .filter(Boolean),
      keyPoints: form.keyPoints
        .split('\n')
        .map((point) => point.trim())
        .filter(Boolean),
      summary: form.summary.trim(),
    }

    setSaving(true)

    try {
      if (editingId) {
        await updateSermon(editingId, sermonData)
        setSuccess('Sermon updated successfully.')
      } else {
        await createSermon(sermonData)
        setSuccess('Sermon created successfully.')
      }

      resetForm()
      await loadSermons()
    } catch (error) {
      console.error('Unable to save sermon:', error)
      setError('Unable to save sermon. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  async function handlePublishToggle(sermon) {
    setError('')
    setSuccess('')

    try {
      await setSermonPublished(sermon.id, !sermon.published)
      await loadSermons()

      setSuccess(
        sermon.published
          ? 'Sermon unpublished successfully.'
          : 'Sermon published successfully.'
      )
    } catch (error) {
      console.error('Unable to update sermon status:', error)
      setError('Unable to update sermon status. Please try again.')
    }
  }

  async function handleDelete(sermonId) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this sermon?'
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    try {
      await deleteSermon(sermonId)
      await loadSermons()

      if (editingId === sermonId) {
        resetForm()
      }

      setSuccess('Sermon deleted successfully.')
    } catch (error) {
      console.error('Unable to delete sermon:', error)
      setError('Unable to delete sermon. Please try again.')
    }
  }

  return (
    <div className="manage-sermons">
      <div className="manage-sermons-header">
        <div>
          <span className="manage-sermons-eyebrow">
            CONTENT MANAGEMENT
          </span>

          <h1>Manage Sermons</h1>

          <p>
            Record, organise and publish sermon notes
            for members and visitors to read.
          </p>
        </div>
      </div>

      <section className="sermon-form-section">
        <h2>{editingId ? 'Edit Sermon' : 'Add New Sermon'}</h2>

        <form onSubmit={handleSubmit} className="sermon-form">
          <div className="sermon-form-group">
            <label htmlFor="sermon-title">Sermon Title</label>

            <input
              id="sermon-title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter sermon title"
              required
            />
          </div>

          <div className="sermon-form-group">
            <label htmlFor="sermon-preacher">Preacher</label>

            <input
              id="sermon-preacher"
              name="preacher"
              type="text"
              value={form.preacher}
              onChange={handleChange}
              placeholder="Enter preacher's name"
              required
            />
          </div>

          <div className="sermon-form-group sermon-form-full">
            <label htmlFor="sermon-date">Date Preached</label>

            <input
              id="sermon-date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="sermon-form-group sermon-form-full">
            <label htmlFor="sermon-verses">
              Bible Verses Discussed
            </label>

            <textarea
              id="sermon-verses"
              name="verses"
              value={form.verses}
              onChange={handleChange}
              placeholder={'Enter one Bible reference per line.\nExample:\nHebrews 11:1\n2 Corinthians 5:7\nProverbs 3:5-6'}
              rows="5"
              required
            />

            <small>Enter each Bible reference on a new line.</small>
          </div>

          <div className="sermon-form-group sermon-form-full">
            <label htmlFor="sermon-key-points">
              Key Teaching Points
            </label>

            <textarea
              id="sermon-key-points"
              name="keyPoints"
              value={form.keyPoints}
              onChange={handleChange}
              placeholder={"Enter one key point per line.\nExample:\nFaith means trusting God.\nFaith requires obedience.\nFaith gives us confidence in God's promises."}
              rows="7"
              required
            />

            <small>Enter each teaching point on a separate line.</small>
          </div>

          <div className="sermon-form-group sermon-form-full">
            <label htmlFor="sermon-summary">Sermon Summary</label>

            <textarea
              id="sermon-summary"
              name="summary"
              value={form.summary}
              onChange={handleChange}
              placeholder="Write a summary of what the preacher taught..."
              rows="6"
              required
            />
          </div>

          {error && (
            <p className="sermon-form-message sermon-error">
              {error}
            </p>
          )}

          {success && (
            <p className="sermon-form-message sermon-success">
              {success}
            </p>
          )}

          <div className="sermon-form-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Update Sermon'
                  : 'Save Sermon'}
            </button>

            {editingId && (
              <button
                type="button"
                className="sermon-cancel-button"
                onClick={resetForm}
              >
                Cancel Editing
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="sermon-list-section">
        <div className="sermon-list-heading">
          <h2>All Sermons</h2>
          <span>{sermons.length} sermons</span>
        </div>

        {loading ? (
          <p className="sermon-list-empty">Loading sermons...</p>
        ) : sermons.length === 0 ? (
          <div className="sermon-list-empty">
            <h3>No Sermons Yet</h3>
            <p>New sermons will appear here after you add them.</p>
          </div>
        ) : (
          <div className="sermon-admin-list">
            {sermons.map((sermon) => (
              <article className="sermon-admin-card" key={sermon.id}>
                <div className="sermon-admin-info">
                  <span
                    className={
                      sermon.published
                        ? 'sermon-status published'
                        : 'sermon-status draft'
                    }
                  >
                    {sermon.published ? 'Published' : 'Draft'}
                  </span>

                  <h3>{sermon.title}</h3>

                  <p>
                    <strong>Preacher:</strong> {sermon.preacher}
                  </p>

                  <p>
                    <strong>Date:</strong> {sermon.date}
                  </p>

                  <p>
                    <strong>Scripture references:</strong>{' '}
                    {Array.isArray(sermon.verses)
                      ? sermon.verses.join(', ')
                      : 'Not added'}
                  </p>

                  <p>
                    <strong>Key points:</strong>{' '}
                    {Array.isArray(sermon.keyPoints)
                      ? sermon.keyPoints.length
                      : 0}
                  </p>
                </div>

                <div className="sermon-admin-actions">
                  <button onClick={() => handleEdit(sermon)}>
                    Edit
                  </button>

                  <button
                    className="sermon-publish-button"
                    onClick={() => handlePublishToggle(sermon)}
                  >
                    {sermon.published ? 'Unpublish' : 'Publish'}
                  </button>

                  <button
                    className="sermon-delete-button"
                    onClick={() => handleDelete(sermon.id)}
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

export default ManageSermons
