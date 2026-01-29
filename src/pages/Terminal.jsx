import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import './t.css';

const Terminal = () => {
  const [commands, setCommands] = useState([
    // { type: 'output', content: 'Kali Linux Terminal Portfolio v1.0' },
    // { type: 'output', content: 'Type "help" to see available commands' },
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [commands]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const projects = [
    {
      name: 'E-Commerce Platform',
      tech: 'React, Node.js, MongoDB',
      description: 'Full-stack e-commerce solution',
      link: 'https://github.com/yourusername/ecommerce'
    },
    {
      name: 'Task Management App',
      tech: 'Vue.js, Express, PostgreSQL',
      description: 'Collaborative task management tool',
      link: 'https://github.com/yourusername/taskapp'
    },
    {
      name: 'Weather Dashboard',
      tech: 'React, OpenWeather API',
      description: 'Real-time weather monitoring',
      link: 'https://github.com/yourusername/weather'
    }
  ];

  const skills = [
    'JavaScript/TypeScript', 'React/Vue', 'Node.js', 'Python',
    'MongoDB', 'PostgreSQL', 'Docker', 'AWS', 'Git'
  ];

  const processCommand = (cmd) => {
    const command = cmd.toLowerCase().trim();
    let newOutput = [];

    switch (command) {
      case 'help':
        newOutput = [
          { type: 'output', content: 'Available commands:' },
          { type: 'output', content: '  help     - Show this help message' },
          { type: 'output', content: '  about    - About me' },
          { type: 'output', content: '  skills   - My technical skills' },
          { type: 'output', content: '  projects - My projects' },
          { type: 'output', content: '  contact  - Contact information' },
          { type: 'output', content: '  clear    - Clear terminal' },
          { type: 'output', content: '  banner   - Show banner' },
        ];
        break;

      case 'about':
        newOutput = [
          { type: 'output', content: '=== ABOUT ME ===' },
          { type: 'output', content: 'Full-stack developer with 3+ years of experience.' },
          { type: 'output', content: 'Passionate about creating efficient and scalable solutions.' },
          { type: 'output', content: 'Always learning new technologies and best practices.' },
        ];
        break;

      case 'skills':
        newOutput = [
          { type: 'output', content: '=== TECHNICAL SKILLS ===' },
          ...skills.map(skill => ({ type: 'output', content: `• ${skill}` }))
        ];
        break;

      case 'projects':
        newOutput = [
          { type: 'output', content: '=== PROJECTS ===' },
          ...projects.map(project => ({
            type: 'output',
            content: `📁 ${project.name}`,
            subcontent: `   Tech: ${project.tech}`,
            link: project.link
          }))
        ];
        break;

      case 'contact':
        newOutput = [
          { type: 'output', content: '=== CONTACT ===' },
          { type: 'output', content: '📧 Email: your.email@domain.com' },
          { type: 'output', content: '💼 LinkedIn: linkedin.com/in/yourprofile' },
          { type: 'output', content: '🐙 GitHub: github.com/yourusername' },
          { type: 'output', content: '🐦 Twitter: @yourhandle' },
        ];
        break;

      case 'clear':
        setCommands([]);
        return;

      case 'banner':
        newOutput = [
          { type: 'output', content: '╔══════════════════════════════════════╗' },
          { type: 'output', content: '║        KALI LINUX PORTFOLIO         ║' },
          { type: 'output', content: '║              TERMINAL               ║' },
          { type: 'output', content: '╚══════════════════════════════════════╝' },
          { type: 'output', content: 'Welcome to my interactive portfolio!' },
        ];
        break;

      case '':
        newOutput = [];
        break;

      default:
        newOutput = [
          { type: 'output', content: `Command not found: ${cmd}` },
          { type: 'output', content: 'Type "help" for available commands' },
        ];
    }

    setCommands(prev => [
      ...prev,
      { type: 'input', content: `$ ${cmd}` },
      ...newOutput
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      processCommand(input);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setCommands([]);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Card className="w-full max-w-3xl">
        <CardContent className="-mt-6 -mb-6 p-0 rounded-lg overflow-hidden border ">
          {/* Kali Terminal Header */}
          <div className="bg-[#1A1B26] px-3 py-1.5 flex items-center justify-between text-gray-200 font-mono text-sm relative">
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
              <span className="text-gray-300 text-xs">kali@Shubham: ~/Desktop/myPortfolio</span>
            </div>

            {/* Right Section: Window Control Buttons */}
            <div className="absolute right-3 flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            </div>
          </div>


          {/* Right Section: Menu options */}
          <div className="flex px-4 bg-[#1A1B26] border-b border-gray-700 items-center space-x-6 text-gray-400 text-xs">
            <span className="hover:text-white cursor-pointer">File</span>
              <span className="hover:text-white cursor-pointer">Actions</span>
              <span className="hover:text-white cursor-pointer">Edit</span>
              <span className="hover:text-white cursor-pointer">View</span>
              <span className="hover:text-white cursor-pointer">Help</span>
            </div>

          {/* Terminal Content */}
          <div className="p-4 font-mono text-[13px] h-96 overflow-y-auto bg-[#1A1B26] text-gray-200 terminal-scrollbar leading-relaxed">
            {commands.map((cmd, index) => (
              <div key={index} className="mb-2">
                {cmd.type === 'input' ? (
                  <div>
                    <span className="text-cyan-400">┌──(</span>
                    <span className="text-blue-400">kali㉿Shubham</span>
                    <span className="text-cyan-400">)-[</span>
                    <span className="text-white">~/Desktop/myPortfolio</span>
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

            {/* Input line */}
            <form onSubmit={handleSubmit} className="ml-0 mt-1">
              <span className="text-cyan-400">┌──(</span>
              <span className="text-blue-400">kali㉿Shubham</span>
              <span className="text-cyan-400">)-[</span>
              <span className="text-white">~/Desktop/myPortfolio</span>
              <span className="text-cyan-400">]</span>
              <br />
              <div className='flex items-center'>
                <span className="text-cyan-400">└─$</span>
                {/* <span className="text-gray-100"></span> */}
                <Input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="flex-1 bg-transparent border-none text-gray-100 focus:outline-none focus:ring-0 font-mono placeholder-gray-600"
                  placeholder="Type a command..."
                />
              </div>
                {/* Inline Style (correct syntax) */}
                <style>{`
                  input:focus {
                    outline: none !important;
                    box-shadow: none !important;
                    border-color: transparent !important;
                  }
                `}</style>
            </form>

            <div ref={terminalEndRef} />
          </div>

          {/* Footer */}
          {/* <div className="bg-[#1E1E2E] px-4 py-2 rounded-b-lg border-t border-gray-800 text-gray-500 text-xs font-mono">
            Press Ctrl+L to clear • Type <span className="text-cyan-400">'help'</span> for commands
          </div> */}
        </CardContent>
      </Card>
    </div>
  );

};

export default Terminal;