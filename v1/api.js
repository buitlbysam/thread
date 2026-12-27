const userId = new URL(document.currentScript.src).searchParams.get('id');

setTimeout(() => { 
    console.warn(userId);
    console.log('testing yay') ;

    console.warn('failed css loading');
    console.error('fatal error: 404');
    console.error('fatal error: 404');
    console.error('fatal error: 404');
    console.error('fatal error: 404');
    console.warn('test');
}, 1000);


// store logs
const recentLogs = [];
const MAX_LOGS = 10;
const originalError = console.error;
const originalWarn = console.warn;

let lastMessage = null;
let repeatCount = 1;

function handleConsole(type, originalMethod, args) {
    const formattedMessage = args.map(arg => {
        if (arg instanceof Error) {
            return arg.stack || `${arg.name}: ${arg.message}`;
        }
        if (typeof arg === 'object' && arg !== null) {
            try {
                return JSON.stringify(arg);
            } catch {
                return '[Circular Object]';
            }
        }

        return String(arg);
    }).join(' ');

    const timestamp = new Date().toLocaleTimeString();
    const prefix = type === 'warn' ? 'w' : 'e';
    const messageKey = `${type}:${formattedMessage}`;

    if (messageKey === lastMessage) {
        repeatCount++;
        recentLogs[recentLogs.length - 1] = `(${repeatCount}${prefix}) [${timestamp}] ${formattedMessage}`;
    } else {
        lastMessage = messageKey;
        recentLogs.push(`(1${prefix}) [${timestamp}] ${formattedMessage}`);

        if (recentLogs.length > MAX_LOGS) { recentLogs.shift(); }
    }
    originalMethod.apply(console, args);
}

console.error = function(...args) { handleConsole('error', originalError, args); };
console.warn = function(...args) { handleConsole('warn', originalWarn, args); };

// load logs
function loadLogs() { console.log(recentLogs.join('\n')); }



// get metadata








