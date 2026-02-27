import React, { useRef, useState, useCallback } from "react";
import * as htmlToImage from "html-to-image";
import { jsPDF } from "jspdf";
import pptxgen from "pptxgenjs";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, ArrowLeft, Monitor, Smartphone, FileText, Presentation as PresentationIcon, Image as ImageIcon, Loader2 } from "lucide-react";
import Home from "./Home";
import Dashboard from "./Dashboard";
import Benchmark from "./Benchmark";
import Models from "./Models";
import { Link } from "wouter";

export default function Presentation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [isExporting, setIsExporting] = useState(false);

  const getImageData = useCallback(async () => {
    if (!containerRef.current) return null;
    try {
      setIsExporting(true);
      
      // html-to-image is much better at modern CSS than html2canvas
      const dataUrl = await htmlToImage.toJpeg(containerRef.current, {
        quality: 0.9,
        backgroundColor: '#f0f0f2',
        style: {
          transform: 'none', // Reset any transforms applied to the node itself during capture
        },
        // Filter out elements that might cause issues if necessary
        filter: (node) => {
          const exclusionClasses = ['no-export'];
          if (node.classList && typeof node.classList.contains === 'function') {
            return !exclusionClasses.some(c => node.classList.contains(c));
          }
          return true;
        }
      });
      
      return dataUrl;
    } catch (e) {
      console.error("html-to-image error:", e);
      throw e;
    } finally {
      setIsExporting(false);
    }
  }, []);

  const exportAsImage = async () => {
    try {
      const imgData = await getImageData();
      if (!imgData) return;
      const link = document.createElement("a");
      link.href = imgData;
      link.download = `ubuntu-xai-design-${device}.jpg`;
      link.click();
    } catch (error) {
      console.error("Failed to export image", error);
      alert("Failed to export image. The layout might be too complex.");
    }
  };

  const exportAsPDF = async () => {
    try {
      const imgData = await getImageData();
      if (!imgData) return;
      
      // Need to determine the dimensions of the captured area
      const rect = containerRef.current?.getBoundingClientRect();
      const width = rect?.width || 1920;
      const height = rect?.height || 1080;
      
      const pdf = new jsPDF({
        orientation: width > height ? "landscape" : "portrait",
        unit: "px",
        format: [width, height]
      });
      pdf.addImage(imgData, "JPEG", 0, 0, width, height);
      pdf.save(`ubuntu-xai-design-${device}.pdf`);
    } catch (error) {
      console.error("Failed to export PDF", error);
      alert("Failed to export PDF. The layout might be too large.");
    }
  };

  const exportAsPPTX = async () => {
    try {
      const imgData = await getImageData();
      if (!imgData) return;
      
      const pptx = new pptxgen();
      
      // Default widescreen slide is 10 x 5.625 inches
      const rect = containerRef.current?.getBoundingClientRect();
      const width = rect?.width || 1920;
      const height = rect?.height || 1080;
      const aspectRatio = width / height;
      
      let w = 10;
      let h = 10 / aspectRatio;
      
      // Scale down if height exceeds slide
      if (h > 5.625) {
        h = 5.625;
        w = h * aspectRatio;
      }

      const slide = pptx.addSlide();
      slide.background = { color: "f0f0f2" };
      slide.addImage({ data: imgData, x: (10 - w)/2, y: (5.625 - h)/2, w: w, h: h });
      pptx.writeFile({ fileName: `ubuntu-xai-design-${device}.pptx` });
    } catch (error) {
      console.error("Failed to export PPTX", error);
      alert("Failed to export PPTX. The layout might be too complex.");
    }
  };

  const pages = [
    { title: "Home / Landing Page", component: <Home />, color: "bg-emerald-500" },
    { title: "Results Dashboard View", component: <Dashboard />, color: "bg-primary" },
    { title: "Benchmark Selection View", component: <Benchmark />, color: "bg-secondary" },
    { title: "Model Directory View", component: <Models />, color: "bg-accent" }
  ];

  return (
    <div className="min-h-screen bg-neutral-900 overflow-hidden flex flex-col font-sans">
      <div className="h-16 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-neutral-400 hover:text-white">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
          </Link>
          <div className="h-6 w-px bg-neutral-800"></div>
          <h1 className="text-white font-medium">Design Presentation View</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-neutral-800 rounded-md p-1 mr-4">
            <Button 
              variant="ghost" 
              size="sm" 
              className={`h-8 px-3 ${device === 'desktop' ? 'bg-neutral-700 text-white' : 'text-neutral-400 hover:text-white'}`}
              onClick={() => setDevice('desktop')}
            >
              <Monitor className="w-4 h-4 mr-2" /> Desktop
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className={`h-8 px-3 ${device === 'mobile' ? 'bg-neutral-700 text-white' : 'text-neutral-400 hover:text-white'}`}
              onClick={() => setDevice('mobile')}
            >
              <Smartphone className="w-4 h-4 mr-2" /> Mobile
            </Button>
          </div>
          
          <div className="flex items-center gap-2 bg-neutral-800 rounded-md p-1 mr-4">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-400 hover:text-white" onClick={() => setScale(s => Math.max(0.1, s - 0.1))}><ZoomOut className="w-4 h-4" /></Button>
            <span className="text-white text-xs w-12 text-center">{Math.round(scale * 100)}%</span>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-400 hover:text-white" onClick={() => setScale(s => Math.min(2, s + 0.1))}><ZoomIn className="w-4 h-4" /></Button>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={exportAsImage} disabled={isExporting} variant="outline" className="bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700 hover:text-white gap-2 min-w-24">
              {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <><ImageIcon className="w-4 h-4" /> PNG</>}
            </Button>
            <Button onClick={exportAsPDF} disabled={isExporting} variant="outline" className="bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700 hover:text-white gap-2 min-w-24">
              {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <><FileText className="w-4 h-4" /> PDF</>}
            </Button>
            <Button onClick={exportAsPPTX} disabled={isExporting} className="bg-primary hover:bg-primary/90 text-white gap-2 min-w-24">
              {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <><PresentationIcon className="w-4 h-4" /> PPTX</>}
            </Button>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto p-12 relative bg-neutral-800/50">
        <div 
          className="origin-top-left transition-transform duration-200 ease-in-out"
          style={{ transform: `scale(${scale})`, width: "max-content", minWidth: "100%" }}
        >
          <div 
            ref={containerRef}
            className="flex flex-wrap gap-24 p-24 bg-[#f0f0f2]"
            style={{ width: "max-content", minWidth: "100%" }}
          >
            {pages.map((page, idx) => (
              <div key={idx} className="flex flex-col gap-6">
                <div className="bg-white text-neutral-500 px-6 py-4 text-sm font-semibold border border-neutral-200 rounded-xl shadow-sm flex items-center justify-between w-max min-w-[300px]">
                  <div className="flex items-center gap-3">
                    <span className={`h-3 w-3 rounded-full ${page.color}`}></span>
                    {page.title}
                  </div>
                  {device === 'mobile' && <span className="text-xs font-normal opacity-50 ml-8">iPhone 14 Pro (393px)</span>}
                  {device === 'desktop' && <span className="text-xs font-normal opacity-50 ml-8">Desktop (1440px)</span>}
                </div>

                {device === 'desktop' ? (
                  <div className="bg-white shadow-2xl rounded-xl overflow-hidden ring-1 ring-neutral-200 flex flex-col w-[1440px]">
                    <div className="h-max overflow-hidden">
                      {/* Pointer events none so it's strictly a view, not interactive within the presentation */}
                      <div className="pointer-events-none w-full h-full">
                        {page.component}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative w-[393px] bg-black rounded-[55px] shadow-2xl ring-[14px] ring-black border-[4px] border-neutral-800 shrink-0">
                    {/* Dynamic Island */}
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-[20px] z-50"></div>
                    
                    {/* Screen Content - Full height for scrolling/exporting but with rounded corners */}
                    <div className="h-max min-h-[852px] w-full overflow-hidden bg-white rounded-[45px] relative">
                      {/* Fake Status Bar */}
                      <div className="absolute top-0 w-full h-14 bg-transparent z-40 flex justify-between items-center px-6 text-[11px] font-medium text-black">
                         <span>9:41</span>
                         <div className="flex items-center gap-1.5">
                           <div className="w-4 h-3 bg-black rounded-[2px]"></div>
                           <div className="w-4 h-3 bg-black rounded-[2px]"></div>
                           <div className="w-6 h-3 bg-black rounded-sm border border-black p-[1px]"><div className="w-full h-full bg-black"></div></div>
                         </div>
                      </div>

                      <div className="pointer-events-none w-full h-full pt-14 pb-8">
                        {page.component}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
