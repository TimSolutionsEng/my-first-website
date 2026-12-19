
import { useEffect, useState } from 'react'
import {
  getEvents,
  createEvent,
  updateEvent,
  setEventPublished,
  deleteEvent,
} from '../../services/events'
import './ManageEvents.css'

function ManageEvents() {
  const [events, setEvents] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingEventId, setEditingEventId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    image: '',
  })

  // Load events from Firestore when the page opens.
  useEffect(() => {
    async function loadEvents() {
      try {
        const savedEvents = await getEvents()
        setEvents(savedEvents)
      } catch (error) {
        console.error('Unable to load events:', error)
        setMessage('Unable to load events. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadEvents()
  }, [])

  // Update form fields.
  function updateField(field, value) {
    setEventForm((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  // Reset the form.
  function resetForm() {
    setEventForm({
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      image: '',
    })

    setEditingEventId(null)
    setShowForm(false)
  }

  // Load an existing event into the form for editing.
  function handleEdit(event) {
    setEventForm({
      title: event.title || '',
      description: event.description || '',
      date: event.date || '',
      time: event.time || '',
      location: event.location || '',
      image: event.image || '',
    })

    setEditingEventId(event.id)
    setShowForm(true)
  }

  // Save a new event or update an existing event.
  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      const eventData = {
        ...eventForm,
      }

      if (editingEventId) {
        // Update the existing event in Firestore.
        await updateEvent(editingEventId, eventData)

        setEvents((previous) =>
          previous.map((item) =>
            item.id === editingEventId
              ? { ...item, ...eventData }
              : item
          )
        )

        setMessage('Event updated successfully.')
      } else {
        // Create a new event in Firestore.
        const document = await createEvent(eventData)

        setEvents((previous) => [
          ...previous,
          {
            ...eventData,
            id: document.id,
            published: false,
          },
        ])

        setMessage('Event saved successfully as a draft.')
      }

      resetForm()
    } catch (error) {
      console.error('Unable to save event:', error)
      setMessage('Unable to save event. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  // Publish or unpublish an event.
  async function togglePublished(event) {
    try {
      const newStatus = !event.published

      await setEventPublished(event.id, newStatus)

      setEvents((previous) =>
        previous.map((item) =>
          item.id === event.id
            ? { ...item, published: newStatus }
            : item
        )
      )

      setMessage(
        newStatus
          ? 'Event published successfully.'
          : 'Event unpublished successfully.'
      )
    } catch (error) {
      console.error('Unable to update event status:', error)
      setMessage('Unable to update event status. Please try again.')
    }
  }

  // Delete an event from Firestore.
  async function removeEvent(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this event?'
    )

    if (!confirmed) return

    try {
      await deleteEvent(id)

      setEvents((previous) =>
        previous.filter((event) => event.id !== id)
      )

      setMessage('Event deleted successfully.')
    } catch (error) {
      console.error('Unable to delete event:', error)
      setMessage('Unable to delete event. Please try again.')
    }
  }

  return (
    <div className="manage-events">
      <div className="manage-events-header">
        <div>
          <span>WEBSITE CONTENT</span>
          <h1>Events Management</h1>
          <p>Create and manage church events and activities.</p>
        </div>

        <button
          onClick={() => {
            if (showForm) {
              resetForm()
            } else {
              setShowForm(true)
            }
          }}
        >
          {showForm ? 'Close Form' : '+ Add Event'}
        </button>
      </div>

      {message && <p role="status">{message}</p>}

      {showForm && (
        <form className="event-form" onSubmit={handleSubmit}>
          <h2>
            {editingEventId ? 'Edit Church Event' : 'New Church Event'}
          </h2>

          <label>
            Event title
            <input
              value={eventForm.title}
              onChange={(event) =>
                updateField('title', event.target.value)
              }
              required
            />
          </label>

          <label>
            Description
            <textarea
              value={eventForm.description}
              onChange={(event) =>
                updateField('description', event.target.value)
              }
              required
            />
          </label>

          <div className="event-form-row">
            <label>
              Event date
              <input
                type="date"
                value={eventForm.date}
                onChange={(event) =>
                  updateField('date', event.target.value)
                }
                required
              />
            </label>

            <label>
              Event time
              <input
                type="time"
                value={eventForm.time}
                onChange={(event) =>
                  updateField('time', event.target.value)
                }
                required
              />
            </label>
          </div>

          <label>
            Location
            <input
              value={eventForm.location}
              onChange={(event) =>
                updateField('location', event.target.value)
              }
              required
            />
          </label>

          <label>
            Image path
            <input
              value={eventForm.image}
              onChange={(event) =>
                updateField('image', event.target.value)
              }
              placeholder="/images/event-poster.jpg"
            />
          </label>

          <p className="event-image-note">
            Image uploads will be connected to Firebase Storage later.
          </p>

          <button type="submit" disabled={saving}>
            {saving
              ? 'Saving...'
              : editingEventId
                ? 'Update Event'
                : 'Save Event'}
          </button>

          {editingEventId && (
            <button type="button" onClick={resetForm}>
              Cancel Editing
            </button>
          )}
        </form>
      )}

      <section className="events-list">
        <h2>Church Events</h2>

        {loading ? (
          <p>Loading events...</p>
        ) : events.length === 0 ? (
          <p>No events have been added yet.</p>
        ) : (
          events.map((event) => (
            <article className="event-item" key={event.id}>
              <div>
                <h3>{event.title}</h3>
                <p>{event.date} · {event.time}</p>
                <p>{event.location}</p>
                <p>
                  Status: {event.published ? 'Published' : 'Draft'}
                </p>
              </div>

              <button onClick={() => handleEdit(event)}>
                Edit
              </button>

              <button onClick={() => togglePublished(event)}>
                {event.published ? 'Unpublish' : 'Publish'}
              </button>

              <button onClick={() => removeEvent(event.id)}>
                Remove
              </button>
            </article>
          ))
        )}
      </section>
    </div>
  )
}

export default ManageEvents
