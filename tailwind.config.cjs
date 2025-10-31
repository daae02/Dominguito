/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			darkCyan: {
  				DEFAULT: '#1B989E',
  				100: '#051e1f',
  				200: '#0b3c3f',
  				300: '#105a5e',
  				400: '#15787e',
  				500: '#1b989e',
  				600: '#24ccd5',
  				700: '#58dce3',
  				800: '#8fe7ec',
  				900: '#c7f3f6'
  			},
  			davysGray: {
  				DEFAULT: '#504D4A',
  				100: '#100f0f',
  				200: '#201f1d',
  				300: '#302e2c',
  				400: '#403d3b',
  				500: '#504d4a',
  				600: '#75706c',
  				700: '#989490',
  				800: '#bab8b5',
  				900: '#dddbda'
  			},
  			tangelo: {
  				DEFAULT: '#FF4900',
  				100: '#341002',
  				200: '#6a2004',
  				300: '#9f2f06',
  				400: '#d43f08',
  				500: '#ff4900',
  				600: '#ff6f32',
  				700: '#ff955f',
  				800: '#ffbb92',
  				900: '#ffe1c4'
  			},
  			gunmetal: {
  				DEFAULT: '#11353F',
  				100: '#030b0d',
  				200: '#07161a',
  				300: '#0a2127',
  				400: '#0e2b34',
  				500: '#11353f',
  				600: '#236f84',
  				700: '#35a8c8',
  				800: '#78c5db',
  				900: '#bbe2ed'
  			},
  			hookersGreen: {
  				DEFAULT: '#648483',
  				100: '#141a1a',
  				200: '#273434',
  				300: '#3b4e4e',
  				400: '#4f6968',
  				500: '#648483',
  				600: '#7f9f9d',
  				700: '#9fb7b6',
  				800: '#bfcfce',
  				900: '#dfe7e7'
  			}
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
