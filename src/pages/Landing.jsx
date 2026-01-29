import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Landing = () => {
  const [commands, setCommands] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const [currentOutputLines, setCurrentOutputLines] = useState([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Window Width:", window.innerWidth);
    console.log("Mobile:", window.innerWidth < 768);
    setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", () => setIsMobile(window.innerWidth < 768));
    console.log("isMobile: ", isMobile)
    return () => window.removeEventListener("resize", () => setIsMobile(window.innerWidth < 768));
  }, []);


  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [commands, currentOutputLines]);

  useEffect(() => {
    setIsVisible(true);
    
    const timer = setTimeout(() => {
      setCurrentStep(1);
      simulateTyping('pwd', 1000);
    }, 3000);

    const cursorInterval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 500);

    return () => {
      clearTimeout(timer);
      clearInterval(cursorInterval);
    };
  }, []);

  // Effect to handle line-by-line output
  useEffect(() => {
    if (currentOutputLines.length > 0 && currentLineIndex < currentOutputLines.length) {
      const timer = setTimeout(() => {
        setCommands(prev => [
          ...prev,
          { type: 'output', content: currentOutputLines[currentLineIndex] }
        ]);
        setCurrentLineIndex(prev => prev + 1);
      }, 500); // Adjust timing between lines (100ms)

      return () => clearTimeout(timer);
    } else if (currentOutputLines.length > 0 && currentLineIndex >= currentOutputLines.length) {
      // All lines have been printed
      setCurrentOutputLines([]);
      setCurrentLineIndex(0);
    }
  }, [currentOutputLines, currentLineIndex]);

  const simulateTyping = (text, delay = 0) => {
    setInput('');
    setIsTyping(true);
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < text.length) {
        setInput(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          handleAutoCommand(text);
          setIsTyping(false);
        }, 500);
      }
    }, 100);
  };

  const handleAutoCommand = (cmd) => {
    switch (cmd) {
      case 'pwd':
        setCommands(prev => [
          ...prev,
          { type: 'input', content: `$ ${cmd}` },
          { type: 'output', content: '/home/shubham/Desktop/someWhere' }
        ]);
        simulateTyping('', 500);
        setTimeout(() => {
          setCurrentStep(2);
        //   simulateTyping('ls', 800);
          simulateTyping('sudo apt install shubham', 1000);
        }, 2000);
        // setTimeout(() => {
        //   setCurrentStep(2);
        // }, 16000);
        break;

    //   case 'ls':
    //     // First add the input command
    //     setCommands(prev => [
    //       ...prev,
    //       { type: 'input', content: `$ ${cmd}` }
    //     ]);
        
    //     // Define all output lines for ls command
    //     const lsOutputLines = [
    //       '📁 Projects/',
    //       '📁 Skills/',
    //       '📁 Experience/',
    //       '📁 Education/',
    //       '📄 resume.pdf',
    //       '📧 contact.txt',
    //       '🌟 shubham/'
    //     ];
        
    //     // Start the line-by-line output
    //     setInput('');
    //     setCurrentOutputLines(lsOutputLines);
        
    //     // Set step after a delay (when all lines are done printing)
    //     setTimeout(() => {
    //       setCurrentStep(3);
    //       simulateTyping('sudo apt install shubham', 1000);
    //     }, lsOutputLines.length * 150 + 1000);
    //     break;

        case 'sudo apt install shubham':
        setCommands(prev => [...prev, { type: 'input', content: `$ ${cmd}` }]);
        const aptOutputLines = [
            'Reading package lists... Done',
            'Building dependency tree... Done',
            'Reading state information... Done',
            'The following NEW packages will be installed:',
            '  shubham',
            '0 upgraded, 1 newly installed, 0 to remove and 0 not upgraded.',
            'Need to get 1,024 MB of archives.',
            'After this operation, 2,048 MB of additional disk space will be used.',
            'Get:1 http://kali.download/kali kali-rolling/main amd64 shubham amd64 1.0 [1,024 MB]',
            'Fetched 1,024 MB in 5s (204 MB/s)',
            'Selecting previously unselected package shubham.',
            '(Reading database ... 425678 files and directories currently installed.)',
            'Preparing to unpack .../shubham_1.0_amd64.deb ...',
            'Unpacking shubham (1.0) ...',
            'Setting up shubham (1.0) ...',
            '',
            '✨ shubham World successfully installed!',
            '💡 Type "code ." to launch the portfolio'
        ];
        setInput('');
        setCurrentOutputLines(aptOutputLines);
        setTimeout(() => {
            if(window.innerWidth < 768)setCurrentStep(4);
            else
            setCurrentStep(3);
            if(window.innerWidth < 768)simulateTyping('code .', 1000);
        }, aptOutputLines.length * 500 + 1000);
        break;

        case 'code .':
        setCommands(prev => [...prev, { type: 'input', content: `$ ${cmd}` }]);
        const launchOutputLines = [
            '🚀 Launching shubham World portfolio...',
            '📦 Starting development server...',
            '🌐 Opening https://www.shubhamverma25.xyz/portfolio',
            '⏳ Please wait...'
        ];
        setCurrentOutputLines(launchOutputLines);
        setTimeout(() => {
            setCurrentStep(4);
            setTimeout(() => {
              // 👉 Detect mobile and navigate accordingly
              if (window.innerWidth < 768) {
                navigate('/home');    // Mobile view
              } else {
                navigate('/vscode');  // Desktop view
              }
            }, 3000);
        }, launchOutputLines.length * 500 + 500);
        break;

        case 'admin':
        setCommands(prev => [...prev, { type: 'input', content: `$ ${cmd}` }]);
        const adminLines = [
            '🚀 Launching admin panel...',
            '📦 Starting admin server...',
            '🌐 Opening https://www.shubhamverma25.xyz/admin',
            '⏳ Please wait...'
        ];
        setCurrentOutputLines(adminLines);
        setTimeout(() => {
            setCurrentStep(4);
            setTimeout(() => {
              navigate('/admin');
            }, 3000);
        }, adminLines.length * 500 + 500);
        break;

      case 'upload':
        setCommands(prev => [...prev, { type: 'input', content: `$ ${cmd}` }]);
        const uploadLines = [
            '🚀 Uploading resume update page...',
            '📦 Starting upload process...',
            '🌐 Opening upload interface...',
            '⏳ Please wait...'
        ];
        setCurrentOutputLines(uploadLines);
        setTimeout(() => {
            setCurrentStep(4);
            setTimeout(() => {
              navigate('/upload-resume');
            }, 3000);
        }, uploadLines.length * 500 + 500);
        break;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isTyping) {
      processCommand(input);
      setInput('');
    }
  };

  const processCommand = (cmd) => {
    const normalizedCmd = cmd.trim().toLowerCase();

    if (['pwd', 'sudo apt install shubham', 'code .', 'admin', 'upload'].includes(normalizedCmd)) {
      handleAutoCommand(normalizedCmd);
    } else {
      setCommands(prev => [
        ...prev,
        { type: 'input', content: `$ ${cmd}` },
        { type: 'output', content: `bash: ${cmd}: command not found` }
      ]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setCommands([]);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div 
        className={`w-full max-w-3xl transition-all duration-500 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <Card className="w-full bg-transparent shadow-2xl">
          <CardContent className="-mt-6 -mb-6 p-0 rounded-lg overflow-hidden">
            {/* Kali Terminal Header */}
            <div 
              className="bg-[#1A1B26] px-3 py-1.5 flex items-center justify-between text-gray-200 font-mono text-sm relative transition-opacity duration-300"
              style={{ opacity: isVisible ? 1 : 0 }}
            >
              {/* Left Section: Logo */}
              <div className="flex items-center absolute left-3">
                <img
                  src="./../../Linux-Shell.png"
                  alt="Terminal Icon"
                  className="w-5 h-5 object-contain border border-gray-500 rounded-sm"
                />
              </div>

              {/* Center Section: Title */}
              <div className="flex-1 text-center">
                <span className="text-gray-300 text-xs">kali@shubham: ~/Desktop/someWhere</span>
              </div>

              {/* Right Section: Window Control Buttons */}
              <div className="absolute right-3 flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-500 rounded-full hover:bg-gray-600 cursor-pointer"></div>
                <div className="w-3 h-3 bg-gray-500 rounded-full hover:bg-gray-600 cursor-pointer"></div>
                <div className="w-3 h-3 bg-blue-600 rounded-full hover:bg-blue-800 cursor-pointer"></div>
              </div>
            </div>

            {/* Menu Options */}
            <div 
              className="flex px-4 bg-[#1A1B26] border-b border-gray-700 items-center space-x-6 text-gray-400 text-xs py-1 transition-opacity duration-300 delay-100"
              style={{ opacity: isVisible ? 1 : 0 }}
            >
              <span className="hover:text-white cursor-pointer">File</span>
              <span className="hover:text-white cursor-pointer">Actions</span>
              <span className="hover:text-white cursor-pointer">Edit</span>
              <span className="hover:text-white cursor-pointer">View</span>
              <span className="hover:text-white cursor-pointer">Help</span>
            </div>

            {/* Terminal Content */}
            <div 
              className="p-4 font-mono text-[13px] h-96 overflow-y-auto bg-[#1A1B26] text-gray-200 terminal-scrollbar leading-relaxed transition-opacity duration-300 delay-200"
              style={{ opacity: isVisible ? 1 : 0 }}
            >
              {commands.map((cmd, index) => (
                <div 
                  key={index} 
                  className="mb-2 transition-all duration-300"
                  style={{ 
                    opacity: 1,
                    transform: 'translateX(0)',
                    transitionDelay: `${index * 50}ms`
                  }}
                >
                  {cmd.type === 'input' ? (
                    <div>
                      <span className="text-cyan-400">┌──(</span>
                      <span className="text-blue-400">kali㉿shubham</span>
                      <span className="text-cyan-400">)-[</span>
                      <span className="text-white">~/Desktop/someWhere</span>
                      <span className="text-cyan-400">]</span>
                      <br />
                      <span className="text-cyan-400">└─$ </span>
                      <span className="text-gray-100">{cmd.content.slice(2)}</span>
                    </div>
                  ) : (
                    <div className="text-gray-300 ml-6">{cmd.content}</div>
                  )}
                </div>
              ))}

              {/* Current Input Line */}
              <form 
                onSubmit={handleSubmit} 
                className="ml-0 mt-1 transition-opacity duration-300 delay-500"
                style={{ opacity: isVisible ? 1 : 0 }}
              >
                <span className="text-cyan-400">┌──(</span>
                <span className="text-blue-400">kali㉿shubham</span>
                <span className="text-cyan-400">)-[</span>
                <span className="text-white">~/Desktop/someWhere</span>
                <span className="text-cyan-400">]</span>
                <br />
                <div className='flex items-center'>
                  <span className="text-cyan-400">└─$</span>
                  <Input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    className="flex-1 bg-transparent border-none text-gray-100 focus:outline-none focus:ring-0 font-mono placeholder-gray-600 ml-1"
                    placeholder={isTyping ? "" : "Type your command here..."}
                    disabled={isTyping}
                  />
                  {isTyping && (
                    <span 
                      className="ml-1 text-cyan-400 transition-opacity duration-500"
                      style={{ opacity: cursorVisible ? 1 : 0 }}
                    >
                      █
                    </span>
                  )}
                </div>
              </form>

              {/* Loading animation for installation step */}
              {currentStep === 3 && (
                <div className="ml-6 mt-4 flex items-center space-x-2 text-green-400 transition-opacity duration-300">
                    <div className="ml-2 text-green-400 text-sl font-mono">
                    <motion.span
                        animate={{ opacity: [1, 0.4, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                    >
                        ... Type 'code .' to launch portfolio
                    </motion.span>
                    </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="ml-6 mt-4 flex items-center space-x-2 text-green-400 transition-opacity duration-300">
                  <div className="w-4 h-4 border-2 border-green-400 border-t-transparent rounded-full animate-spin"></div>
                  <span>Launching portfolio...</span>
                </div>
              )}

              <div ref={terminalEndRef} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Custom Styles */}
      <style>{`
        input:focus {
          outline: none !important;
          box-shadow: none !important;
          border-color: transparent !important;
        }
        .terminal-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .terminal-scrollbar::-webkit-scrollbar-track {
          background: #1A1B26;
        }
        .terminal-scrollbar::-webkit-scrollbar-thumb {
          background: #4B5563;
          border-radius: 4px;
        }
        .terminal-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6B7280;
        }
      `}</style>
    </div>
  );
};

export default Landing;