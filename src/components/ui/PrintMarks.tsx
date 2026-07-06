"use client";

export default function PrintMarks() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 opacity-10 mix-blend-difference hidden md:block">
      {/* Top Left Crop */}
      <div className="absolute top-6 left-6 w-3 h-3 border-t border-l border-current"></div>
      
      {/* Top Right Crop */}
      <div className="absolute top-6 right-6 w-3 h-3 border-t border-r border-current"></div>
      
      {/* Bottom Left Crop */}
      <div className="absolute bottom-6 left-6 w-3 h-3 border-b border-l border-current"></div>
      
      {/* Bottom Right Crop */}
      <div className="absolute bottom-6 right-6 w-3 h-3 border-b border-r border-current"></div>
    </div>
  );
}
