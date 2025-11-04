import '../styles/globals.css'


export const metadata = {
  title: 'Woyage AI - Image Gallery',
  description: 'Image gallery with modal slider - Woyage AI exercise',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  )
}
