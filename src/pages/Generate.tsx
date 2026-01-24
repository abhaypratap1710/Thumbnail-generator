import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { colorSchemes, dummyThumbnails, type AspectRatio, type IThumbnail, type ThumbnailStyle } from "../assets/assets";
import SoftBackDrop from "../components/SoftBackDrop";
import AspectRatioSelector from "../components/AspectRationSelector";
import StyleSelector from "../components/StyleSelector";
import ColorSchemeSelector from "../components/ColorSchemeSelector";
import PreviewPanel from "../components/PreviewPanel";

const Generate = () => {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [thumbnail, setThumbnail] = useState<IThumbnail | null>(null);
  const [loading, setLoading] = useState(false);
  const [aspectRatios, setAspectRatio] = useState<AspectRatio>('16:9');
  const [colorSchemeId, setColorSchemeId] = useState<string>(colorSchemes[0].id);
  const [style, setStyle] = useState<ThumbnailStyle>('Bold & Graphic');
  const [styleDropdowmOpen, setStyleDropdowmOpen] = useState(false);
  const handleGenerate= async()=>{

  }
  const fetchThumbnail=async ()=>{
        if(id){
          const thumbnail:any=dummyThumbnails.find((thumbnail)=>thumbnail._id===id)
          setThumbnail(thumbnail)
          setAdditionalDetails(thumbnail.user_prompt)
          setTitle(thumbnail.title)
          setColorSchemeId(thumbnail.color_scheme)
          setAspectRatio(thumbnail.aspect_ratio)
          setStyle(thumbnail.style)
          setLoading(false)
          
        }
  }
  useEffect(()=>{
    if(id){
      fetchThumbnail()
    }
  },[id])

  return (
    <>
      <SoftBackDrop />
      <div className="pt-24 min-h-screen">
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 lg:pb-8">
          
          {/* Main Grid Container: Side-by-side on desktop */}
          <div className="grid lg:grid-cols-[400px_1fr] gap-8 items-start">
            
            {/* LEFT COLUMN: Input Form */}
            <div className={`space-y-6 ${id && 'pointer-events-none'}`}>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 shadow-xl space-y-6 backdrop-blur-sm">
                <div>
                  <h2 className="text-xl font-bold text-zinc-100 mb-1">Create Your Thumbnail</h2>
                  <p className="text-sm text-zinc-400">Describe your vision and let AI bring it to life</p>
                </div>

                <div className="space-y-5">
                  {/* Title input */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-zinc-200">Title or Topic</label>
                    <input 
                      type="text" 
                      value={title} 
                      onChange={(e) => setTitle(e.target.value)} 
                      maxLength={100} 
                      placeholder="e.g., 10 Tips for Better Sleep" 
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-black/40 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                    <div className="flex justify-end">
                      <span className="text-xs text-zinc-500">{title.length}/100</span>
                    </div>
                  </div>

                  <AspectRatioSelector value={aspectRatios} onChange={setAspectRatio} />
                  <StyleSelector value={style} onChange={setStyle} isOpen={styleDropdowmOpen} setIsOpen={setStyleDropdowmOpen} />
                  <ColorSchemeSelector value={colorSchemeId} onChange={setColorSchemeId} />

                  {/* Additional Details */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-zinc-200">
                      Additional Prompt <span className="text-zinc-500 text-xs">(Optional)</span>
                    </label>
                    <textarea 
                      value={additionalDetails} 
                      onChange={(e) => setAdditionalDetails(e.target.value)} 
                      rows={3} 
                      placeholder="Add any specific elements, mood, or style preferences..." 
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-black/40 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
                    />
                  </div>
                </div>

                {/* Generate Button */}
                {!id && (
                  <button onClick={handleGenerate} 
                    disabled={loading}
                    className="w-full py-4 rounded-xl font-bold text-white bg-pink-600 hover:bg-pink-700 transition-all active:scale-[0.98] shadow-[0_0_20px_rgba(219,39,119,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Generating...' : 'Generate Thumbnail'}
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Preview Panel */}
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 shadow-xl backdrop-blur-sm min-h-[500px]">
              <h2 className="text-xl font-bold text-zinc-100 mb-6">Preview</h2>
              <PreviewPanel thumbnail={thumbnail} isLoading={loading} aspectRatio={aspectRatios} />
            </div>

          </div>
        </main>
      </div>
    </>
  );
};

export default Generate;