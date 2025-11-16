import { useState, useRef } from 'react'
import '../styles/upload.css'

export default function SyllabusUpload({ onUpload }) {
  const [loading, setLoading] = useState(false)
  const [fileName, setFileName] = useState('')
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef(null)

  const handleFileChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const validTypes = ['application/pdf', 'text/plain', 'application/msword']
    if (!validTypes.includes(file.type) && !file.name.endsWith('.docx')) {
      alert('Please upload a valid file (PDF, TXT, DOC, or DOCX)')
      return
    }

    setFileName(file.name)
    setLoading(true)
    setUploadProgress(0)

    // Simulate file processing with progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval)
          return 90
        }
        return prev + Math.random() * 30
      })
    }, 300)

    // Mock file processing - extract topics
    setTimeout(() => {
      clearInterval(progressInterval)
      setUploadProgress(100)

      const mockTopics = [
        { id: '1', name: 'Introduction to Algorithms', description: 'Basic concepts and complexity analysis' },
        { id: '2', name: 'Data Structures', description: 'Arrays, Linked Lists, Stacks, Queues' },
        { id: '3', name: 'Sorting Algorithms', description: 'Quick Sort, Merge Sort, Heap Sort' },
        { id: '4', name: 'Graph Theory', description: 'BFS, DFS, Dijkstra, MST' },
        { id: '5', name: 'Dynamic Programming', description: 'Memoization and tabulation' },
      ]

      onUpload(mockTopics)
      setLoading(false)
      setUploadProgress(0)
      setFileName('')
      fileInputRef.current.value = ''
    }, 2000)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
    e.currentTarget.classList.add('drag-over')
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    e.currentTarget.classList.remove('drag-over')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    e.currentTarget.classList.remove('drag-over')

    const files = e.dataTransfer.files
    if (files.length > 0) {
      fileInputRef.current.files = files
      handleFileChange({ target: fileInputRef.current })
    }
  }

  return (
    <div className="upload-section">
      <div className="upload-header">
        <h2>Upload Your Syllabus</h2>
        <p className="upload-subtitle">Extract topics automatically using AI</p>
      </div>

      <div
        className="upload-box"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          id="file-input"
          onChange={handleFileChange}
          accept=".pdf,.txt,.doc,.docx"
          disabled={loading}
          className="file-input"
        />
        <label htmlFor="file-input" className="upload-label">
          <div className="upload-icon">📄</div>
          <p>Drop your file here or click to upload</p>
          <span className="file-hint">Supports PDF, TXT, DOC, DOCX (Max 10MB)</span>
          {fileName && <span className="file-name">✓ {fileName}</span>}
        </label>
      </div>

      {loading && (
        <div className="upload-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${uploadProgress}%` }}></div>
          </div>
          <p className="progress-text">{Math.round(uploadProgress)}% Processing...</p>
        </div>
      )}
    </div>
  )
}
