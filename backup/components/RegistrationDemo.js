export default function RegistrationDemo() {
    // Implementing plain JS events via React attributes for the SPA requirement
    return (
        <div>
            <h2>JS Event Handling Demo</h2>
            <input type="text" placeholder="onFocus / onBlur" 
                   onFocus={(e) => e.target.style.background = 'yellow'} 
                   onBlur={(e) => e.target.style.background = 'white'} />
            
            <button onMouseOver={(e) => e.target.style.color = 'red'} 
                    onMouseOut={(e) => e.target.style.color = 'black'}
                    onClick={() => alert('Clicked!')}>
                Hover & Click Me
            </button>

            <input type="text" placeholder="onKeyPress" 
                   onKeyPress={(e) => console.log('Key pressed:', e.key)} />
        </div>
    );
}