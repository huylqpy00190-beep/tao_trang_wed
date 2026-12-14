import React from 'react';

export default function DropZone({ onDropBlock, children }) {
  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const blockType = e.dataTransfer.getData('application/wbp-block');
        if (blockType && onDropBlock) {
          onDropBlock(blockType);
        }
      }}
      style={{ minHeight: '100%' }}
    >
      {children}
    </div>
  );
}
