// import React, { useState, useEffect } from 'react';

// const AccessibilityToggle = () => {
//   const [highContrast, setHighContrast] = useState(false);
//   const [largeText, setLargeText] = useState(false);

//   useEffect(() => {
//     document.body.classList.toggle('high-contrast', highContrast);
//     document.body.classList.toggle('large-text', largeText);
//   }, [highContrast, largeText]);

//   return (
//     <div style={{ position: 'fixed', top: 10, right: 10, zIndex: 1000 }}>
//       <button onClick={() => setHighContrast(!highContrast)} aria-label="Toggle high contrast">High Contrast</button>
//       <button onClick={() => setLargeText(!largeText)} aria-label="Toggle large text">Large Text</button>
//     </div>
//   );
// };

// export default AccessibilityToggle;