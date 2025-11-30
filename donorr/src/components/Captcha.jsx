import { useState, useEffect, useRef } from 'react';
import { RefreshCw } from 'lucide-react';

const Captcha = ({ onVerify }) => {
  const [captchaText, setCaptchaText] = useState('');
  const [userInput, setUserInput] = useState('');
  const canvasRef = useRef(null);

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    let text = '';
    for (let i = 0; i < 6; i++) {
      text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(text);
    setUserInput('');
    onVerify(false);
    return text;
  };

  const drawCaptcha = (text) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Background with gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#f3f4f6');
    gradient.addColorStop(1, '#e5e7eb');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add noise lines
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.3)`;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }
    
    // Draw text with variations
    ctx.font = 'bold 32px Arial';
    ctx.textBaseline = 'middle';
    
    for (let i = 0; i < text.length; i++) {
      ctx.save();
      
      const x = 20 + i * 30;
      const y = canvas.height / 2;
      
      // Random rotation
      const angle = (Math.random() - 0.5) * 0.4;
      ctx.translate(x, y);
      ctx.rotate(angle);
      
      // Random color
      const colors = ['#dc2626', '#2563eb', '#16a34a', '#9333ea', '#ea580c'];
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      
      // Draw character
      ctx.fillText(text[i], 0, 0);
      
      ctx.restore();
    }
    
    // Add noise dots
    for (let i = 0; i < 50; i++) {
      ctx.fillStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.3)`;
      ctx.fillRect(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        2,
        2
      );
    }
  };

  useEffect(() => {
    const text = generateCaptcha();
    drawCaptcha(text);
  }, []);

  const handleRefresh = () => {
    const text = generateCaptcha();
    drawCaptcha(text);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setUserInput(value);
    
    // Check if captcha matches
    if (value.length === captchaText.length) {
      const isValid = value === captchaText;
      onVerify(isValid);
    } else {
      onVerify(false);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        Security Verification
      </label>
      
      {/* Canvas CAPTCHA */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <canvas
            ref={canvasRef}
            width="200"
            height="60"
            className="border-2 border-gray-300 rounded-lg shadow-sm"
          />
        </div>
        
        <button
          type="button"
          onClick={handleRefresh}
          className="p-2 text-gray-600 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors"
          title="Refresh CAPTCHA"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
      </div>
      
      {/* Input Field */}
      <div>
        <input
          type="text"
          value={userInput}
          onChange={handleInputChange}
          placeholder="Enter the characters above"
          maxLength={6}
          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
        />
        <p className="text-xs text-gray-500 mt-1">
          Enter the {captchaText.length} characters shown above (case-sensitive)
        </p>
      </div>
      
      {/* Verification Status */}
      {userInput.length === captchaText.length && (
        <div className="flex items-center">
          {userInput === captchaText ? (
            <span className="text-sm text-green-600 font-medium flex items-center">
              <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Verified!
            </span>
          ) : (
            <span className="text-sm text-red-600 font-medium flex items-center">
              <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              Incorrect, please try again
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Captcha;
