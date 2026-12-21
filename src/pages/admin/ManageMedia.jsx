
import { useCallback, useEffect, useState } from 'react'
import ImageUploader from '../../components/ImageUploader'
import {
  getAllMedia,
  createMediaItem,
  updateMediaItem,
  setMediaPublished,
  deleteMediaItem,
} from '../../services/media'

import './ManageMedia.css'

function ManageMedia() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)

  const emptyForm = {
    title: '',
    description: '',
    category: 'Worship',
  }

  const [form, setForm] = useState(emptyForm)

  const loadMedia = useCallback(async () => {
    try {
      const data = await getAllMedia()

      data.sort((a, b) => {
        const first = a.createdAt?.toMillis?.() || 0
        const second = b.createdAt?.toMillis?.() || 0
        return second - first
      })

      setItems(data)
    } catch (error) {
      console.error('Unable to load media:', error)
      setMessage('Unable to load media items.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    async function fetchMedia() {
      try {
        const data = await getAllMedia()

        data.sort((a, b) => {
          const first = a.createdAt?.toMillis?.() || 0
          const second = b.createdAt?.toMillis?.() || 0
          return second - first
        })

        if (isMounted) {
          setItems(data)
        }
      } catch (error) {
        console.error('Unable to load media:', error)

        if (isMounted) {
          setMessage('Unable to load media items.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchMedia()

    return () => {
      isMounted = false
    }
  }, [])

  function updateField(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  function resetForm() {
    setForm(emptyForm)
    setSelectedFile(null)
    setEditingId(null)
  }

  function editItem(item) {
    setEditingId(item.id)
    setSelectedFile(null)

    setForm({
      title: item.title || '',
      description: item.description || '',
      category: item.category || 'Worship',
    })

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      if (editingId) {
        const existingItem = items.find(
          (item) => item.id === editingId
        )

        await updateMediaItem(
          editingId,
          {
            ...form,
            oldStoragePath: existingItem?.storagePath,
          },
          selectedFile
        )

        setMessage('Media item updated successfully.')
      } else {
        await createMediaItem(form, selectedFile)
        setMessage('Media item added successfully as a draft.')
      }

      resetForm()
      await loadMedia()
    } catch (error) {
      console.error('Unable to save media:', error)
      setMessage(error.message || 'Unable to save media item.')
    } finally {
      setSaving(false)
    }
  }

  async function togglePublished(item) {
    try {
      await setMediaPublished(item.id, !item.published)
      await loadMedia()

      setMessage(
        item.published
          ? 'Media item unpublished.'
          : 'Media item published successfully.'
      )
    } catch (error) {
      console.error('Unable to change publication status:', error)
      setMessage('Unable to update publication status.')
    }
  }

  async function handleDelete(item) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.title}"?`
    )

    if (!confirmed) return

    try {
      await deleteMediaItem(item.id, item.storagePath)
      await loadMedia()
      setMessage('Media item deleted successfully.')
    } catch (error) {
      console.error('Unable to delete media:', error)
      setMessage('Unable to delete media item.')
    }
  }

  if (loading) {
    return <p>Loading media...</p>
  }

  return (
    <div className="manage-media">
      <header className="manage-media-header">
        <span>WEBSITE CONTENT</span>
        <h1>Media Management</h1>
        <p>Upload and manage photographs displayed in your church gallery.</p>
      </header>

      <section className="manage-media-form-section">
        <h2>{editingId ? 'Edit Media Item' : 'Add New Media'}</h2>

        <form onSubmit={handleSubmit}>
          <label>
            Image Title
            <input
              name="title"
              value={form.title}
              onChange={updateField}
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              required
            />
          </label>

          <label>
            Category
            <select
              name="category"
              value={form.category}
              onChange={updateField}
            >
              <option value="Worship">Worship</option>
              <option value="Fellowship">Fellowship</option>
              <option value="The Word">The Word</option>
              <option value="Events">Events</option>
              <option value="Outreach">Outreach</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <ImageUploader
            currentImage={
              editingId
                ? items.find((item) => item.id === editingId)?.image
                : ''
            }
            onFileChange={setSelectedFile}
            required={!editingId}
          />

          <div className="manage-media-form-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Update Media'
                  : 'Add Media'}
            </button>

            {editingId && (
              <button
                type="button"
                className="media-cancel-button"
                onClick={resetForm}
              >
                Cancel Editing
              </button>
            )}
          </div>
        </form>

        {message && (
          <p className="manage-media-message" role="status">
            {message}
          </p>
        )}
      </section>

      <section className="manage-media-list-section">
        <h2>Gallery Items ({items.length})</h2>

        {items.length === 0 ? (
          <p>No media items have been added yet.</p>
        ) : (
          <div className="manage-media-grid">
            {items.map((item) => (
              <article className="manage-media-card" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="manage-media-card-content">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <strong className={item.published ? 'published' : 'draft'}>
                    {item.published ? 'Published' : 'Draft'}
                  </strong>

                  <div className="manage-media-card-actions">
                    <button onClick={() => editItem(item)}>
                      Edit
                    </button>

                    <button onClick={() => togglePublished(item)}>
                      {item.published ? 'Unpublish' : 'Publish'}
                    </button>

                    <button
                      className="media-delete-button"
                      onClick={() => handleDelete(item)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default ManageMedia
