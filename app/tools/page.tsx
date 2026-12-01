import Link from '../../components/Link';

export default function Page() {
  return (
    <main className="p-4 text-black dark:text-white">
      <p><Link t="home" l="/"/> / tools</p>
      <h1>Google Drive PDF Document Scanner Compressor</h1><br/>
      Google Drive&apos;s mobile app has a built-in scanner that scans docs and uploads as PDFs. But the PDFs are really large in size cause of the camera. Most of the time you dont really want a high res photo of your docs, just the context and info is enough.
      <br/><br/>
      This tool will compress the PDF to a smaller size while keeping the quality of the text and images. It will also remove any unnecessary metadata and optimize the PDF for web viewing.
      <br/><br/>
      How it works: <br/>
      1. It takes your PDFs and extracts images from them using . <br/>
      2. It compresses the images while maintaining quality. <br/>
      3. It reassembles the compressed images into a new PDF file. <br/>
    </main>
  );
}

/*
export default function Page() {
  return (
    <main className="p-4 text-black dark:text-white">
      <h1>Google Drive PDF Document Scanner Compressor</h1><br/>
      Google Drive&apos;s mobile app has a built-in scanner that scans docs and uploads as PDFs. But the PDFs are really large in size cause of the camera. Most of the time you dont really want a high res photo of your docs, just the context and info is enough.
      <br/><br/>
      This tool will compress the PDF to a smaller size while keeping the quality of the text and images. It will also remove any unnecessary metadata and optimize the PDF for web viewing.
      <br/><br/>
      How it works: <br/>
      1. It takes your PDFs and extracts images from them using . <br/>
      2. It compresses the images while maintaining quality. <br/>
      3. It reassembles the compressed images into a new PDF file. <br/>
    </main>
  );
}

/*
export default function Page() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          This is a test page.
        </h1>
      </main>
    </div>
  );
}*/