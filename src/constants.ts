import { 
  Keyboard, Mouse, Monitor, Cpu, MemoryStick as Ram, 
  Gamepad as Gpu, HardDrive, Cpu as Motherboard, 
  Code, FileCode, FileJson, Database, Wifi, Cloud, 
  Lock, Shield, Eye, Bell, ShieldAlert, Binary
} from 'lucide-react';

export interface CardType {
  id: string;
  name: string;
  icon: any;
  info: string;
}

export const HARDWARE_SET: CardType[] = [
  { id: 'keyboard', name: 'Keyboard', icon: Keyboard, info: 'The primary input device for text and commands.' },
  { id: 'mouse', name: 'Mouse', icon: Mouse, info: 'A pointing device used to interact with graphical interfaces.' },
  { id: 'monitor', name: 'Monitor', icon: Monitor, info: 'The visual display unit that shows output from the computer.' },
  { id: 'cpu', name: 'CPU', icon: Cpu, info: 'The brain of the computer that processes all instructions.' },
  { id: 'ram', name: 'RAM', icon: Ram, info: 'Short-term memory used to store active data and programs.' },
  { id: 'gpu', name: 'GPU', icon: Gpu, info: 'Processes graphics and offloads calculation tasks from the CPU.' },
  { id: 'hdd', name: 'Hard Drive', icon: HardDrive, info: 'Long-term storage device for your files and OS.' },
  { id: 'mobo', name: 'Motherboard', icon: Motherboard, info: 'The main circuit board that connects all components.' },
];

export const SOFTWARE_SET: CardType[] = [
  { id: 'python', name: 'Python', icon: Code, info: 'A high-level programming language known for readability.' },
  { id: 'html', name: 'HTML', icon: FileCode, info: 'The standard markup language for creating web pages.' },
  { id: 'json', name: 'JSON', icon: FileJson, info: 'A lightweight data format used for server-client communication.' },
  { id: 'db', name: 'Database', icon: Database, info: 'An organized collection of structured information or data.' },
  { id: 'wifi', name: 'WiFi', icon: Wifi, info: 'Wireless network protocol used for local area networking.' },
  { id: 'cloud', name: 'Cloud', icon: Cloud, info: 'On-demand availability of computer system resources over the internet.' },
  { id: 'binary', name: 'Binary', icon: Binary, info: 'The base-2 numeral system used by almost all modern computers.' },
  { id: 'code', name: 'Source Code', icon: Code, info: 'The human-readable version of a computer program.' },
];

export const CYBER_SET: CardType[] = [
  { id: 'lock', name: 'Encryption', icon: Lock, info: 'Encoding information to prevent unauthorized access.' },
  { id: 'shield', name: 'Firewall', icon: Shield, info: 'A security system that monitors and controls network traffic.' },
  { id: 'eye', name: 'Monitoring', icon: Eye, info: 'The continuous observation of systems for security events.' },
  { id: 'bell', name: 'Alerts', icon: Bell, info: 'Notifications sent when a suspicious activity is detected.' },
  { id: 'hacker', name: 'Hacker', icon: ShieldAlert, info: 'An individual who uses computers to gain unauthorized access to data.' },
  { id: 'vpn', name: 'VPN', icon: Shield, info: 'Creates a secure connection over a public network.' },
];

export const DIFFICULTY_LEVELS = {
  EASY: { name: 'Easy', grid: 12, cols: 4 }, // 4x3
  MEDIUM: { name: 'Medium', grid: 16, cols: 4 }, // 4x4
  HARD: { name: 'Hard', grid: 24, cols: 6 }, // 6x4
};
