
import { useEffect, useState } from 'react'

function ImageUploader({ currentImage = '', onFileChange, required = false }) {
  const [selectedPreview, setSelectedPreview] = useState('')

  useEffect(() => {
    return () => {
      if (selectedPreview) {
        URL.revokeObjectURL(selectedPreview)
      }
    }
  }, [selectedPreview])

  function handleImageChange(event) {
    const file = event.target.files?.[0]

    if (!file) return

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ]

    if (!allowedTypes.includes(file.type)) {
      alert('Please select a JPG, PNG or WebP image.')
      event.target.value = ''
      return
    }

    if (file.size > 20* 1024 * 1024) {
      alert('Image size must not exceed 20 MB.')
      event.target.value = ''
      return
    }

    const previewUrl = URL.createObjectURL(file)

    setSelectedPreview(previewUrl)
    onFileChange(file)
  }

  const preview = selectedPreview || currentImage

  return (
    <div className="image-uploader">
      <label>
        Choose Image

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageChange}
          required={required}
        />
      </label>

      {preview && (
        <div className="image-uploader-preview">
          <img src={preview} alt="Selected image preview" />
        </div>
      )}

      <p>JPG, PNG or WebP. Maximum file size: 20 MB.</p>
    </div>
  )
}

export default ImageUploader
