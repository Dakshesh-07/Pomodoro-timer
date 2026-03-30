/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    // In this environment, we want to show the vanilla HTML pages.
    // Since Vite serves index.html by default, we don't strictly need this,
    // but we'll keep it as a fallback or just a message.
    console.log('Celestial Focus App Loaded');
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#050508] text-white z-[100] pointer-events-none opacity-0">
      Redirecting to Celestial Focus...
    </div>
  );
}
