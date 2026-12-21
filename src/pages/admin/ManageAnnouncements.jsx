
import { useEffect, useState } from 'react'
import {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  setAnnouncementPublished,
  deleteAnnouncement,
} from '../../services/announcements'
import './ManageAnnouncements.css'

function ManageAnnouncements() {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    title: '',
    message: '',
    category: 'General',
  })

  async function loadAnnouncements() {
    try {
      setError('')
      const data = await getAnnouncements()
      setAnnouncements(data)
    } catch (error) {
      console.error('Unable to load announcements:', error)
      setError('Unable to load announcements. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Load announcements when the page first opens.
  useEffect(() => {
    let isMounted = true

    getAnnouncements()
      .then((data) => {
        if (isMounted) {
          setAnnouncements(data)
        }
      })
      .catch((error) => {
        console.error('Unable to load announcements:', error)

        if (isMounted) {
          setError('Unable to load announcements. Please try again.')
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

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  function resetForm() {
    setFormData({
      title: '',
      message: '',
      category: 'General',
    })

    setEditingId(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!formData.title.trim() || !formData.message.trim()) {
      setError('Please provide both a title and announcement message.')
      return
    }

    try {
      setSaving(true)
      setError('')

      if (editingId) {
        await updateAnnouncement(editingId, {
          ...formData,
          title: formData.title.trim(),
          message: formData.message.trim(),
        })
      } else {
        await createAnnouncement({
          ...formData,
          title: formData.title.trim(),
          message: formData.message.trim(),
        })
      }

      resetForm()
      await loadAnnouncements()
    } catch (error) {
      console.error('Unable to save announcement:', error)
      setError('Unable to save announcement. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  function handleEdit(announcement) {
    setEditingId(announcement.id)

    setFormData({
      title: announcement.title || '',
      message: announcement.message || '',
      category: announcement.category || 'General',
    })

    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handlePublishToggle(announcement) {
    try {
      setError('')

      await setAnnouncementPublished(
        announcement.id,
        !announcement.published
      )

      await loadAnnouncements()
    } catch (error) {
      console.error('Unable to update announcement status:', error)
      setError('Unable to update announcement status.')
    }
  }

  async function handleDelete(announcementId) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this announcement?'
    )

    if (!confirmed) return

    try {
      setError('')
      await deleteAnnouncement(announcementId)
      await loadAnnouncements()
    } catch (error) {
      console.error('Unable to delete announcement:', error)
      setError('Unable to delete announcement.')
    }
  }

  return (
    <div className="manage-announcements">
      <div className="announcements-header">
        <div>
          <span className="announcements-eyebrow">
            CONTENT MANAGEMENT
          </span>
          <h1>Announcements</h1>
          <p>Create and manage important church announcements.</p>
        </div>
      </div>

      {error && (
        <div className="announcements-error">
          {error}
        </div>
      )}

      <section className="announcement-form-section">
        <h2>
          {editingId ? 'Edit Announcement' : 'Create Announcement'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="announcement-form-group">
            <label htmlFor="announcement-title">
              Announcement Title
            </label>

            <input
              id="announcement-title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter announcement title"
              required
            />
          </div>

          <div className="announcement-form-group">
            <label htmlFor="announcement-category">
              Category
            </label>

            <select
              id="announcement-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="General">General</option>
              <option value="Services">Services</option>
              <option value="Events">Events</option>
              <option value="Youth">Youth</option>
              <option value="Community">Community</option>
            </select>
          </div>

          <div className="announcement-form-group">
            <label htmlFor="announcement-message">
              Announcement Message
            </label>

            <textarea
              id="announcement-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write the announcement details..."
              rows="6"
              required
            />
          </div>

          <div className="announcement-form-actions">
            <button
              type="submit"
              disabled={saving}
              className="announcement-save-button"
            >
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Update Announcement'
                  : 'Create Announcement'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="announcement-cancel-button"
              >
                Cancel Editing
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="announcement-list-section">
        <div className="announcement-list-heading">
          <h2>All Announcements</h2>
          <span>{announcements.length} total</span>
        </div>

        {loading ? (
          <p>Loading announcements...</p>
        ) : announcements.length === 0 ? (
          <div className="announcement-empty">
            <h3>No announcements yet</h3>
            <p>Create your first announcement using the form above.</p>
          </div>
        ) : (
          <div className="announcement-list">
            {announcements.map((announcement) => (
              <article
                className="announcement-admin-card"
                key={announcement.id}
              >
                <div className="announcement-admin-content">
                  <span className="announcement-category">
                    {announcement.category || 'General'}
                  </span>

                  <h3>{announcement.title}</h3>

                  <p>{announcement.message}</p>

                  <span
                    className={
                      announcement.published
                        ? 'announcement-status published'
                        : 'announcement-status draft'
                    }
                  >
                    {announcement.published
                      ? 'Published'
                      : 'Draft'}
                  </span>
                </div>

                <div className="announcement-admin-actions">
                  <button
                    type="button"
                    onClick={() => handleEdit(announcement)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePublishToggle(announcement)}
                  >
                    {announcement.published ? 'Unpublish' : 'Publish'}
                  </button>

                  <button
                    type="button"
                    className="announcement-delete-button"
                    onClick={() => handleDelete(announcement.id)}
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

export default ManageAnnouncements
