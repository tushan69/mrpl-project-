import React, { useRef } from 'react';
import { Award, Printer, X, ShieldCheck, Download, Image as ImageIcon } from 'lucide-react';

export default function CertificateModal({ course, learnerName, completionDate, score, onClose }) {
  const certFrameRef = useRef(null);
  if (!course || !learnerName) return null;

  const certId = `MRPL-CERT-2026-${(course.id || 'COURSE').toUpperCase()}-${(learnerName.split(' ')[0] || 'LEARNER').toUpperCase()}`;
  const displayDate = completionDate || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const handlePrint = () => {
    window.print();
  };

  const exportAsPNG = () => {
    const certNode = certFrameRef.current;
    if (!certNode) return;

    const width = certNode.offsetWidth || 680;
    const height = certNode.offsetHeight || 480;

    const canvas = document.createElement('canvas');
    canvas.width = width * 2;
    canvas.height = height * 2;
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);

    // Draw solid white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Draw elegant double border
    ctx.strokeStyle = '#004b87';
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, width - 20, height - 20);
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, width - 36, height - 36);

    // Header text
    ctx.fillStyle = '#004b87';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MANGALORE REFINERY AND PETROCHEMICALS LIMITED', width / 2, 50);

    ctx.fillStyle = '#64748b';
    ctx.font = '11px sans-serif';
    ctx.fillText('CENTER FOR LEARNING & HUMAN RESOURCE DEVELOPMENT', width / 2, 68);

    // Divider
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 40, 80);
    ctx.lineTo(width / 2 + 40, 80);
    ctx.stroke();

    // Certificate Title
    ctx.fillStyle = '#0f2942';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText('CERTIFICATE OF COMPLETION', width / 2, 115);

    ctx.fillStyle = '#64748b';
    ctx.font = 'italic 13px sans-serif';
    ctx.fillText('This credential is proudly presented to', width / 2, 140);

    // Learner Name
    ctx.fillStyle = '#004b87';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText(learnerName, width / 2, 185);

    // Rationale
    ctx.fillStyle = '#334155';
    ctx.font = '13px sans-serif';
    ctx.fillText('for successfully completing 100% of the course requirements for:', width / 2, 225);

    // Course Title
    ctx.fillStyle = '#059669';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(`"${course.title}"`, width / 2, 260);

    // Grade & Date Box
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(width / 2 - 160, 285, 320, 45);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.strokeRect(width / 2 - 160, 285, 320, 45);

    ctx.fillStyle = '#64748b';
    ctx.font = '10px sans-serif';
    ctx.fillText('GRADE ACHIEVED', width / 2 - 80, 302);
    ctx.fillText('ISSUE DATE', width / 2 + 80, 302);

    ctx.fillStyle = '#004b87';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(score ? `${score}%` : '100% (Passed)', width / 2 - 80, 320);
    ctx.fillText(displayDate, width / 2 + 80, 320);

    // Signatures & Verification ID
    ctx.fillStyle = '#004b87';
    ctx.font = 'italic bold 15px serif';
    ctx.textAlign = 'left';
    ctx.fillText('Dr. A. K. Sharma', 40, 380);

    ctx.fillStyle = '#0f2942';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('Dr. A. K. Sharma', 40, 396);
    ctx.fillStyle = '#64748b';
    ctx.font = '10px sans-serif';
    ctx.fillText('Chief Learning Officer, MRPL', 40, 410);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#64748b';
    ctx.font = '10px sans-serif';
    ctx.fillText('CREDENTIAL VERIFICATION ID', width - 40, 380);
    ctx.fillStyle = '#004b87';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(certId, width - 40, 400);

    const pngUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = `MRPL_Certificate_${learnerName.replace(/[^a-zA-Z0-9]/g, '_')}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        animation: 'fadeIn 0.25s ease-out'
      }}
    >
      <div 
        style={{
          width: '100%',
          maxWidth: '720px',
          background: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Modal Header */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 1.5rem',
            background: 'var(--primary)',
            color: '#ffffff'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.95rem' }}>
            <Award size={20} style={{ color: 'var(--secondary)' }} />
            <span>Official MRPL Training Certificate</span>
          </div>
          
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button 
              className="btn" 
              onClick={exportAsPNG}
              style={{
                background: 'rgba(255,255,255,0.2)',
                color: '#ffffff',
                border: 'none',
                padding: '0.4rem 0.75rem',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                cursor: 'pointer',
                borderRadius: '6px'
              }}
            >
              <ImageIcon size={14} /> Download Image (PNG)
            </button>

            <button 
              className="btn" 
              onClick={handlePrint}
              style={{
                background: 'rgba(255,255,255,0.2)',
                color: '#ffffff',
                border: 'none',
                padding: '0.4rem 0.75rem',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                cursor: 'pointer',
                borderRadius: '6px'
              }}
            >
              <Printer size={14} /> Print / Save PDF
            </button>

            <button 
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                padding: '0.2rem',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable Certificate Frame */}
        <div 
          ref={certFrameRef}
          id="printable-cert-frame"
          style={{
            padding: '2.25rem',
            background: '#ffffff',
            margin: '1rem',
            border: '6px double #004b87',
            borderRadius: '8px',
            textAlign: 'center',
            position: 'relative'
          }}
        >
          {/* Corporate Header */}
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, letterSpacing: '2px', color: '#004b87', textTransform: 'uppercase' }}>
              MANGALORE REFINERY AND PETROCHEMICALS LIMITED
            </div>
            <div style={{ fontSize: '0.65rem', color: '#64748b', marginTop: '0.2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Center for Learning & Human Resource Development
            </div>
          </div>

          <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, #004b87, #059669)', margin: '0 auto 1.25rem auto' }} />

          {/* Certificate Title */}
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'Georgia, serif', color: '#0f2942', margin: '0 0 0.4rem 0', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Certificate of Completion
          </h1>
          <p style={{ fontSize: '0.8rem', color: '#64748b', fontStyle: 'italic', margin: 0 }}>
            This credential is proudly presented to
          </p>

          {/* Learner Name */}
          <div style={{ margin: '1rem 0' }}>
            <h2 style={{ fontSize: '1.85rem', color: '#004b87', fontFamily: 'Georgia, serif', margin: 0, borderBottom: '2px solid #e2e8f0', display: 'inline-block', paddingBottom: '0.25rem', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
              {learnerName}
            </h2>
          </div>

          {/* Rationale */}
          <p style={{ fontSize: '0.85rem', color: '#334155', maxWidth: '480px', margin: '0 auto 1rem auto', lineHeight: 1.5 }}>
            for successfully completing 100% of the course requirements and mastering the prescribed competency framework for:
          </p>

          {/* Course Name */}
          <h3 style={{ fontSize: '1.2rem', color: '#059669', margin: '0 0 1.25rem 0', fontWeight: 700 }}>
            "{course.title}"
          </h3>

          {/* Metrics Grid */}
          <div style={{ display: 'inline-flex', gap: '2rem', background: '#f8fafc', padding: '0.5rem 1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '1.5rem', fontSize: '0.75rem' }}>
            <div>
              <span style={{ color: '#64748b', display: 'block', fontSize: '0.65rem' }}>GRADE ACHIEVED</span>
              <strong style={{ color: '#004b87' }}>{score ? `${score}%` : '100% (Passed)'}</strong>
            </div>
            <div style={{ borderLeft: '1px solid #cbd5e1', paddingLeft: '2rem' }}>
              <span style={{ color: '#64748b', display: 'block', fontSize: '0.65rem' }}>ISSUE DATE</span>
              <strong style={{ color: '#004b87' }}>{displayDate}</strong>
            </div>
          </div>

          {/* Signatures & Seal Section */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '0.5rem', padding: '0 0.5rem' }}>
            
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '1.1rem', fontFamily: 'serif', fontStyle: 'italic', color: '#004b87', borderBottom: '1px dashed #94a3b8', paddingBottom: '0.25rem', marginBottom: '0.25rem' }}>
                Dr. A. K. Sharma
              </div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#0f2942' }}>Dr. A. K. Sharma</div>
              <div style={{ fontSize: '0.65rem', color: '#64748b' }}>Chief Learning Officer, MRPL</div>
            </div>

            {/* Official Gold Seal Graphic */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div 
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(217, 119, 6, 0.3)',
                  border: '2px solid #ffffff'
                }}
              >
                <ShieldCheck size={28} />
              </div>
              <span style={{ fontSize: '0.55rem', fontWeight: 800, color: '#d97706', marginTop: '0.25rem', letterSpacing: '0.5px' }}>
                VERIFIED ACCREDITED
              </span>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.65rem', color: '#64748b', marginBottom: '0.2rem' }}>CREDENTIAL VERIFICATION</div>
              <code style={{ fontSize: '0.65rem', background: '#f1f5f9', padding: '0.2rem 0.4rem', borderRadius: '4px', color: '#004b87', fontWeight: 700 }}>
                {certId}
              </code>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
