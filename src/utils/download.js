// crm-frontend/src/utils/download.js
export const downloadFile = (blob, filename) => {
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.URL.revokeObjectURL(url)
}

export const downloadExcel = async (apiEndpoint, filename) => {
  try {
    const response = await fetch(apiEndpoint, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    })
    
    if (!response.ok) throw new Error('Error al exportar')
    
    const blob = await response.blob()
    downloadFile(blob, filename)
    return true
  } catch (error) {
    console.error('Error:', error)
    return false
  }
}

export const downloadCSV = async (apiEndpoint, filename) => {
  try {
    const response = await fetch(apiEndpoint, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    })
    
    if (!response.ok) throw new Error('Error al exportar')
    
    const blob = await response.blob()
    downloadFile(blob, filename)
    return true
  } catch (error) {
    console.error('Error:', error)
    return false
  }
}