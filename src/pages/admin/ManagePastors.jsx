
import { useEffect, useState } from 'react'
import {
  getLeadership,
  createLeader,
  updateLeader,
  setLeaderPublished,
  deleteLeader,
} from '../../services/leadership'
import './ManagePastors.css'

function ManagePastors() {
  const [leaders, setLeaders] = useState([])
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [bio, setBio] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Load leaders from Firestore.
  async function loadLeaders() {
    try {
      setError('')
      const data = await getLeadership()
      setLeaders(data)
    } catch (loadError) {
      console.error('Error loading leaders:', loadError)
      setError('Unable to load leadership profiles.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let isMounted = true

    getLeadership()
      .then((data) => {
        if (isMounted) {
          setLeaders(data)
        }
      })
      .catch((loadError) => {
        console.error('Error loading leaders:', loadError)
        if (isMounted) {
          setError('Unable to load leadership profiles.')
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

  // Clear the form.
  function resetForm() {
    setName('')
    setRole('')
    setBio('')
    setEditingId(null)
  }

  // Save a new leader or update an existing one.
  async function handleSubmit(event) {
    event.preventDefault()

    setSaving(true)
    setMessage('')
    setError('')

    const leaderData = {
      name: name.trim(),
      role: role.trim(),
      bio: bio.trim(),
    }

    try {
      if (editingId) {
        await updateLeader(editingId, leaderData)
        setMessage('Leadership profile updated successfully.')
      } else {
        await createLeader(leaderData)
        setMessage('Leadership profile added successfully.')
      }

      resetForm()
      await loadLeaders()
    } catch (saveError) {
      console.error('Error saving leader:', saveError)
      setError('Unable to save the leadership profile. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  // Load a leader into the form for editing.
  function handleEdit(leader) {
    setName(leader.name || '')
    setRole(leader.role || '')
    setBio(leader.bio || '')
    setEditingId(leader.id)
    setMessage('')
    setError('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  // Publish or unpublish a leader.
  async function handlePublish(leader) {
    try {
      setError('')
      setMessage('')

      await setLeaderPublished(leader.id, !leader.published)

      setMessage(
        leader.published
          ? 'Leadership profile unpublished.'
          : 'Leadership profile published.'
      )

      await loadLeaders()
    } catch (publishError) {
      console.error('Error changing publication status:', publishError)
      setError('Unable to change the publication status.')
    }
  }

  // Delete a leader.
  async function handleDelete(leader) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${leader.name}?`
    )

    if (!confirmed) return

    try {
      setError('')
      setMessage('')

      await deleteLeader(leader.id)

      if (editingId === leader.id) {
        resetForm()
      }

      setMessage('Leadership profile deleted successfully.')
      await loadLeaders()
    } catch (deleteError) {
      console.error('Error deleting leader:', deleteError)
      setError('Unable to delete the leadership profile.')
    }
  }

  return (
    <div className="manage-pastors">

      <div className="manage-pastors-header">
        <div>
          <span className="manage-pastors-label">
            CHURCH CONTENT
          </span>

          <h1>Manage Leadership</h1>

          <p>
            Add and manage pastors and leaders serving in the church.
          </p>
        </div>
      </div>

      {message && (
        <div className="pastors-message">
          {message}
        </div>
      )}

      {error && (
        <div className="pastors-error">
          {error}
        </div>
      )}

      {/* Add or edit a leadership profile */}
      <section className="pastors-form-section">
        <div className="pastors-section-heading">
          <h2>
            {editingId ? 'Edit Leadership Profile' : 'Add a Leader'}
          </h2>

          <p>
            Enter the leader's information below.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="pastors-form">

          <div className="pastors-form-group">
            <label htmlFor="leader-name">Full Name</label>

            <input
              id="leader-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter the leader's full name"
              required
            />
          </div>

          <div className="pastors-form-group">
            <label htmlFor="leader-role">Position</label>

            <input
              id="leader-role"
              type="text"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              placeholder="e.g. Senior Pastor, Associate Pastor"
              required
            />
          </div>

          <div className="pastors-form-group">
            <label htmlFor="leader-bio">Biography</label>

            <textarea
              id="leader-bio"
              value={bio}
              onChange={(event) => setBio(event.target.value)}
              placeholder="Write a short biography about the leader..."
              rows="6"
              required
            />
          </div>

          <div className="pastors-form-actions">
            <button
              type="submit"
              className="pastors-save-button"
              disabled={saving}
            >
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Update Leader'
                  : 'Add Leader'}
            </button>

            {editingId && (
              <button
                type="button"
                className="pastors-cancel-button"
                onClick={resetForm}
              >
                Cancel Editing
              </button>
            )}
          </div>

        </form>
      </section>

      {/* Existing leadership profiles */}
      <section className="pastors-list-section">
        <div className="pastors-section-heading">
          <h2>Existing Leaders</h2>

          <p>
            Manage the leadership profiles displayed on the website.
          </p>
        </div>

        {loading ? (
          <p className="pastors-status">
            Loading leadership profiles...
          </p>
        ) : leaders.length === 0 ? (
          <div className="pastors-empty">
            <h3>No leaders added yet</h3>
            <p>
              Add your first leadership profile using the form above.
            </p>
          </div>
        ) : (
          <div className="pastors-list">

            {leaders.map((leader) => (
              <article className="pastor-item" key={leader.id}>

                <div className="pastor-item-info">
                  <div className="pastor-item-heading">
                    <h3>{leader.name}</h3>

                    <span
                      className={
                        leader.published
                          ? 'pastor-status published'
                          : 'pastor-status draft'
                      }
                    >
                      {leader.published ? 'Published' : 'Draft'}
                    </span>
                  </div>

                  <p className="pastor-role">
                    {leader.role}
                  </p>

                  <p className="pastor-bio">
                    {leader.bio}
                  </p>
                </div>

                <div className="pastor-item-actions">

                  <button
                    type="button"
                    className="pastor-edit-button"
                    onClick={() => handleEdit(leader)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="pastor-publish-button"
                    onClick={() => handlePublish(leader)}
                  >
                    {leader.published ? 'Unpublish' : 'Publish'}
                  </button>

                  <button
                    type="button"
                    className="pastor-delete-button"
                    onClick={() => handleDelete(leader)}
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

export default ManagePastors
