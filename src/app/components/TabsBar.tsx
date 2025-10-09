"use client";
import React from "react";
import clsx from "clsx";

export default function TabsBar({
  openFiles,
  activeFile,
  onSelect,
}: {
  openFiles: string[];
  activeFile: string | null;
  onSelect: (file: string) => void;
}) {
  return (
    <div className="flex bg-gray-800 border-b border-gray-700">
      {openFiles.map((file) => (
        <button
          key={file}
          onClick={() => onSelect(file)}
          className={clsx(
            "px-4 py-2 text-sm border-r border-gray-700 hover:bg-gray-700",
            activeFile === file ? "bg-gray-700 text-green-400" : "text-gray-300"
          )}
        >
          {file.split("/").pop()}
        </button>
      ))}
    </div>
  );
}
