
import { useEffect, useState } from 'react'
import {
  getHomepageContent,
  saveHomepageContent,
} from '../../services/homepage'
import './ManageHomepage.css'

function ManageHomepage() {
  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function loadHomepage() {
      try {
        const data = await getHomepageContent()
        setContent(data)
      } catch (error) {
        console.error('Unable to load homepage:', error)
        setMessage('Unable to load homepage content.')
      } finally {
        setLoading(false)
      }
    }

    loadHomepage()
  }, [])

  function updateSection(section, field, value) {
    setContent((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        [field]: value,
      },
    }))
  }

  function updateSlide(index, field, value) {
    setContent((previous) => ({
      ...previous,
      slides: previous.slides.map((slide, slideIndex) =>
        slideIndex === index
          ? { ...slide, [field]: value }
          : slide
      ),
    }))
  }

  function addSlide() {
    setContent((previous) => ({
      ...previous,
      slides: [
        ...previous.slides,
        {
          id: `slide-${Date.now()}`,
          image: '/images/hero-worship.jpg',
          heading: '',
          description: '',
          buttonText: '',
          buttonLink: '/',
        },
      ],
    }))
  }

  function removeSlide(index) {
    setContent((previous) => ({
      ...previous,
      slides: previous.slides.filter(
        (_, slideIndex) => slideIndex !== index
      ),
    }))
  }

  async function handleSave(event) {
    event.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      await saveHomepageContent(content)
      setMessage('Homepage content saved successfully.')
    } catch (error) {
      console.error('Unable to save homepage:', error)
      setMessage('Unable to save changes. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p>Loading homepage content...</p>
  }

  if (!content) {
    return <p>{message || 'Homepage content is unavailable.'}</p>
  }

  return (
    <div className="manage-homepage">
      <div className="manage-homepage-header">
        <span>WEBSITE CONTENT</span>
        <h1>Homepage Management</h1>
        <p>Edit the content displayed on your church homepage.</p>
      </div>

      <form onSubmit={handleSave}>
        <section className="manage-homepage-section">
          <h2>Hero Slideshow</h2>
          <p>Manage the slides displayed at the top of your homepage.</p>

          {content.slides.map((slide, index) => (
            <div className="homepage-slide-editor" key={slide.id}>
              <h3>Slide {index + 1}</h3>

              <label>
                Heading
                <input
                  value={slide.heading}
                  onChange={(event) =>
                    updateSlide(index, 'heading', event.target.value)
                  }
                  required
                />
              </label>

              <label>
                Description
                <textarea
                  value={slide.description}
                  onChange={(event) =>
                    updateSlide(index, 'description', event.target.value)
                  }
                  required
                />
              </label>

              <label>
                Image path
                <input
                  value={slide.image}
                  onChange={(event) =>
                    updateSlide(index, 'image', event.target.value)
                  }
                  required
                />
              </label>

              <label>
                Button text
                <input
                  value={slide.buttonText}
                  onChange={(event) =>
                    updateSlide(index, 'buttonText', event.target.value)
                  }
                  required
                />
              </label>

              <label>
                Button link
                <input
                  value={slide.buttonLink}
                  onChange={(event) =>
                    updateSlide(index, 'buttonLink', event.target.value)
                  }
                  required
                />
              </label>

              <button
                type="button"
                className="homepage-remove-button"
                onClick={() => removeSlide(index)}
              >
                Remove Slide
              </button>
            </div>
          ))}

          <button
            type="button"
            className="homepage-add-button"
            onClick={addSlide}
          >
            + Add Slide
          </button>
        </section>

        <section className="manage-homepage-section">
          <h2>Welcome Section</h2>
          <p>Edit the main welcome message on your homepage.</p>

          <label>
            Heading
            <input
              value={content.welcome.heading}
              onChange={(event) =>
                updateSection('welcome', 'heading', event.target.value)
              }
              required
            />
          </label>

          <label>
            Description
            <textarea
              value={content.welcome.description}
              onChange={(event) =>
                updateSection('welcome', 'description', event.target.value)
              }
              required
            />
          </label>

          <label>
            Button text
            <input
              value={content.welcome.buttonText}
              onChange={(event) =>
                updateSection('welcome', 'buttonText', event.target.value)
              }
              required
            />
          </label>

          <label>
            Button link
            <input
              value={content.welcome.buttonLink}
              onChange={(event) =>
                updateSection('welcome', 'buttonLink', event.target.value)
              }
              required
            />
          </label>
        </section>

        <section className="manage-homepage-section">
          <h2>About Preview</h2>
          <p>Edit the church introduction displayed on your homepage.</p>

          <label>
            Heading
            <input
              value={content.about.heading}
              onChange={(event) =>
                updateSection('about', 'heading', event.target.value)
              }
              required
            />
          </label>

          <label>
            Description
            <textarea
              value={content.about.description}
              onChange={(event) =>
                updateSection('about', 'description', event.target.value)
              }
              required
            />
          </label>

          <label>
            Image path
            <input
              value={content.about.image}
              onChange={(event) =>
                updateSection('about', 'image', event.target.value)
              }
              required
            />
          </label>

          <label>
            Button text
            <input
              value={content.about.buttonText}
              onChange={(event) =>
                updateSection('about', 'buttonText', event.target.value)
              }
              required
            />
          </label>

          <label>
            Button link
            <input
              value={content.about.buttonLink}
              onChange={(event) =>
                updateSection('about', 'buttonLink', event.target.value)
              }
              required
            />
          </label>
        </section>

        <div className="homepage-save-area">
          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save Homepage Changes'}
          </button>

          {message && <p role="status">{message}</p>}
        </div>
      </form>
    </div>
  )
}

export default ManageHomepage
