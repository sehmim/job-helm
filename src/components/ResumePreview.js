import React, { useState } from 'react';
import styles from './ResumePreview.module.css';

export default function ResumePreview({ data, onClose }) {
    const [htmlPreview, setHtmlPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handlePreview = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/preview-resume', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ data }),
            });
            if (!response.ok) throw new Error('Failed to load preview');
            const result = await response.json();
            setHtmlPreview(result.html);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = async () => {
        try {
            const response = await fetch('/api/download-resume', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ data }),
            });
            if (!response.ok) throw new Error('Failed to download');

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'resume.pdf'; // Or .docx if fallback
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (err) {
            setError(err.message);
        }
    };

    // Auto-load preview on mount
    React.useEffect(() => {
        handlePreview();
    }, []);

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h2>Resume Preview</h2>
                    <button onClick={onClose} className={styles.closeBtn}>&times;</button>
                </div>

                <div className={styles.content}>
                    <div className={styles.sidebar}>
                        <h3>Template</h3>
                        <select className={styles.select} disabled>
                            <option>Default Template (Sehmim_Haque.docx)</option>
                        </select>

                        <div className={styles.actions}>
                            <button onClick={handleDownload} className={styles.downloadBtn}>
                                Download PDF
                            </button>
                        </div>
                    </div>

                    <div className={styles.previewPane}>
                        {loading && <div className={styles.loader}>Generating preview...</div>}
                        {error && <div className={styles.error}>{error}</div>}
                        {htmlPreview && (
                            <div
                                className={styles.previewContent}
                                dangerouslySetInnerHTML={{ __html: htmlPreview }}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
