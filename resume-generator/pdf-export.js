// PDF Export functionality
document.addEventListener('DOMContentLoaded', function() {
    const downloadPdfBtn = document.getElementById('download-pdf');
    
    downloadPdfBtn.addEventListener('click', exportToPDF);
    
    async function exportToPDF() {
        const { jsPDF } = window.jspdf;
        const resumePreview = document.getElementById('resume-preview');
        
        // Show loading state
        const originalText = downloadPdfBtn.innerHTML;
        downloadPdfBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating PDF...';
        downloadPdfBtn.disabled = true;
        
        try {
            // Create a temporary clone for PDF generation
            const tempClone = resumePreview.cloneNode(true);
            
            // Remove buttons and interactive elements from clone
            const buttons = tempClone.querySelectorAll('button');
            buttons.forEach(button => button.remove());
            
            // Add print-specific styles
            tempClone.style.width = '210mm';
            tempClone.style.minHeight = '297mm';
            tempClone.style.padding = '20mm';
            tempClone.style.boxSizing = 'border-box';
            tempClone.style.backgroundColor = 'white';
            
            document.body.appendChild(tempClone);
            
            // Convert to canvas
            const canvas = await html2canvas(tempClone, {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff'
            });
            
            // Remove temporary clone
            document.body.removeChild(tempClone);
            
            // Create PDF
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });
            
            // Calculate dimensions
            const imgWidth = 210;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            
            // Add image to PDF
            pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, imgWidth, imgHeight);
            
            // Generate filename
            const name = document.getElementById('name').value || 'resume';
            const filename = `${name.toLowerCase().replace(/\s+/g, '_')}_resume.pdf`;
            
            // Save PDF
            pdf.save(filename);
            
            // Show success notification
            showNotification('PDF downloaded successfully!', 'success');
            
        } catch (error) {
            console.error('Error generating PDF:', error);
            showNotification('Error generating PDF. Please try again.', 'error');
        } finally {
            // Restore button state
            downloadPdfBtn.innerHTML = originalText;
            downloadPdfBtn.disabled = false;
        }
    }
    
    function showNotification(message, type) {
        // Create notification (reusing from main script)
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Add animation if not already present
        if (!document.querySelector('#pdfNotificationStyle')) {
            const style = document.createElement('style');
            style.id = 'pdfNotificationStyle';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
});