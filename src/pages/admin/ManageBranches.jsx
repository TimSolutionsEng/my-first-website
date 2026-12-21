
import { useEffect, useState } from 'react'
import {
  getBranches,
  createBranch,
  updateBranch,
  setBranchPublished,
  deleteBranch,
} from '../../services/branches'
import './ManageBranches.css'

const emptyForm = {
  name: '',
  slug: '',
  location: '',
  address: '',
  pastor: '',
  phone: '',
  email: '',
  serviceTimes: '',
  description: '',
}

function ManageBranches() {
  const [branches, setBranches] = useState([])
  const [branchForm, setBranchForm] = useState(emptyForm)
  const [showForm, setShowForm] = useState(false)
  const [editingBranchId, setEditingBranchId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  // Load branches from Firestore.
  useEffect(() => {
    async function loadBranches() {
      try {
        const savedBranches = await getBranches()
        setBranches(savedBranches)
      } catch (error) {
        console.error('Unable to load branches:', error)
        setMessage('Unable to load branches. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadBranches()
  }, [])

  // Update form fields.
  function updateField(field, value) {
    setBranchForm((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  // Reset the form.
  function resetForm() {
    setBranchForm(emptyForm)
    setEditingBranchId(null)
    setShowForm(false)
  }

  // Load a branch into the form for editing.
  function handleEdit(branch) {
    setBranchForm({
      name: branch.name || '',
      slug: branch.slug || '',
      location: branch.location || '',
      address: branch.address || '',
      pastor: branch.pastor || '',
      phone: branch.phone || '',
      email: branch.email || '',
      serviceTimes: branch.serviceTimes || '',
      description: branch.description || '',
    })

    setEditingBranchId(branch.id)
    setShowForm(true)
    setMessage('')
  }

  // Save a new branch or update an existing one.
  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setMessage('')

    const branchData = {
      ...branchForm,
      name: branchForm.name.trim(),
      slug: branchForm.slug
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-'),
      location: branchForm.location.trim(),
      address: branchForm.address.trim(),
      pastor: branchForm.pastor.trim(),
      phone: branchForm.phone.trim(),
      email: branchForm.email.trim(),
      serviceTimes: branchForm.serviceTimes.trim(),
      description: branchForm.description.trim(),
    }

    try {
      if (editingBranchId) {
        await updateBranch(editingBranchId, branchData)

        setBranches((previous) =>
          previous.map((branch) =>
            branch.id === editingBranchId
              ? { ...branch, ...branchData }
              : branch
          )
        )

        setMessage('Branch updated successfully.')
      } else {
        const document = await createBranch(branchData)

        setBranches((previous) => [
          ...previous,
          {
            ...branchData,
            id: document.id,
            published: false,
          },
        ])

        setMessage('Branch saved successfully as a draft.')
      }

      resetForm()
    } catch (error) {
      console.error('Unable to save branch:', error)
      setMessage('Unable to save branch. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  // Publish or unpublish a branch.
  async function togglePublished(branch) {
    try {
      const newStatus = !branch.published

      await setBranchPublished(branch.id, newStatus)

      setBranches((previous) =>
        previous.map((item) =>
          item.id === branch.id
            ? { ...item, published: newStatus }
            : item
        )
      )

      setMessage(
        newStatus
          ? 'Branch published successfully.'
          : 'Branch unpublished successfully.'
      )
    } catch (error) {
      console.error('Unable to update branch status:', error)
      setMessage('Unable to update branch status. Please try again.')
    }
  }

  // Delete a branch.
  async function removeBranch(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this branch?'
    )

    if (!confirmed) return

    try {
      await deleteBranch(id)

      setBranches((previous) =>
        previous.filter((branch) => branch.id !== id)
      )

      setMessage('Branch deleted successfully.')
    } catch (error) {
      console.error('Unable to delete branch:', error)
      setMessage('Unable to delete branch. Please try again.')
    }
  }

  return (
    <div className="manage-branches">
      <div className="manage-branches-header">
        <div>
          <span>WEBSITE CONTENT</span>
          <h1>Branches Management</h1>
          <p>Create and manage church branches and locations.</p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (showForm) {
              resetForm()
            } else {
              setMessage('')
              setShowForm(true)
            }
          }}
        >
          {showForm ? 'Close Form' : '+ Add Branch'}
        </button>
      </div>

      {message && (
        <p className="branch-message" role="status">
          {message}
        </p>
      )}

      {showForm && (
        <form className="branch-form" onSubmit={handleSubmit}>
          <h2>
            {editingBranchId ? 'Edit Church Branch' : 'Add New Branch'}
          </h2>

          <div className="branch-form-row">
            <label>
              Branch name
              <input
                value={branchForm.name}
                onChange={(event) =>
                  updateField('name', event.target.value)
                }
                placeholder="e.g. Divine Harvesters - Buhweju"
                required
              />
            </label>

            <label>
              URL slug
              <input
                value={branchForm.slug}
                onChange={(event) =>
                  updateField('slug', event.target.value)
                }
                placeholder="e.g. buhweju"
                required
              />
            </label>
          </div>

          <label>
            Location
            <input
              value={branchForm.location}
              onChange={(event) =>
                updateField('location', event.target.value)
              }
              placeholder="e.g. Buhweju, Uganda"
              required
            />
          </label>

          <label>
            Physical address
            <input
              value={branchForm.address}
              onChange={(event) =>
                updateField('address', event.target.value)
              }
              placeholder="Enter the branch's physical address"
            />
          </label>

          <label>
            Pastor / Branch leader
            <input
              value={branchForm.pastor}
              onChange={(event) =>
                updateField('pastor', event.target.value)
              }
              placeholder="Enter the pastor's name"
            />
          </label>

          <div className="branch-form-row">
            <label>
              Phone number
              <input
                type="tel"
                value={branchForm.phone}
                onChange={(event) =>
                  updateField('phone', event.target.value)
                }
                placeholder="e.g. +256..."
              />
            </label>

            <label>
              Email address
              <input
                type="email"
                value={branchForm.email}
                onChange={(event) =>
                  updateField('email', event.target.value)
                }
                placeholder="Branch email address"
              />
            </label>
          </div>

          <label>
            Service days and times
            <textarea
              value={branchForm.serviceTimes}
              onChange={(event) =>
                updateField('serviceTimes', event.target.value)
              }
              placeholder="e.g. Sunday: 9:00 AM – 12:00 PM"
            />
          </label>

          <label>
            Branch description
            <textarea
              value={branchForm.description}
              onChange={(event) =>
                updateField('description', event.target.value)
              }
              placeholder="Describe this church branch..."
              required
            />
          </label>

          <div className="branch-form-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? 'Saving...'
                : editingBranchId
                  ? 'Update Branch'
                  : 'Save Branch'}
            </button>

            <button
              type="button"
              className="branch-cancel-button"
              onClick={resetForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <section className="branches-list">
        <h2>Church Branches</h2>

        {loading ? (
          <p>Loading branches...</p>
        ) : branches.length === 0 ? (
          <p>No branches have been added yet.</p>
        ) : (
          branches.map((branch) => (
            <article className="branch-item" key={branch.id}>
              <div className="branch-item-details">
                <h3>{branch.name}</h3>
                <p>{branch.location}</p>
                <p>URL: /branches/{branch.slug}</p>
                <p>
                  Status: {branch.published ? 'Published' : 'Draft'}
                </p>
              </div>

              <div className="branch-item-actions">
                <button
                  type="button"
                  onClick={() => handleEdit(branch)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => togglePublished(branch)}
                >
                  {branch.published ? 'Unpublish' : 'Publish'}
                </button>

                <button
                  type="button"
                  onClick={() => removeBranch(branch.id)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  )
}

export default ManageBranches
