import Gallery from '../components/Gallery'

export default function Page() {
  return (
    <main className="min-h-screen flex flex-col items-center py-12">
      <h1 className="text-3xl font-semibold mb-6">Woyage AI — Image Gallery</h1>
      <p className="text-sm text-gray-600 mb-4">Responsive gallery + modal slider (Picsum API)</p>
      <Gallery />
    </main>
  )
}
