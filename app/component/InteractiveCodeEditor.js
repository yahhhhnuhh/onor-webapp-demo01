'use client';

import { useState } from 'react';
import React from 'react';

export default function InteractiveCodeEditor({ 
  defaultCode, 
  title, 
  description,
  exampleType = 'div'
}) {
  const [code, setCode] = useState(defaultCode);

  const extractClasses = (codeString) => {
    const imgClassMatch = codeString.match(/<img[^>]*class="([^"]*)"/);
    if (imgClassMatch) return imgClassMatch[1];
    
    const classMatch = codeString.match(/class="([^"]*)"/) || codeString.match(/className="([^"]*)"/);
    return classMatch ? classMatch[1] : '';
  };

  const extractContent = (codeString) => {
    if (exampleType === 'button') {
      const match = codeString.match(/>([^<]+)</);
      return match ? match[1].trim() : 'Click Me';
    }
    if (exampleType === 'text') {
      const match = codeString.match(/>([^<]+)</);
      return match ? match[1].trim() : 'Hello World';
    }
    if (exampleType === 'image') {
      const imgMatch = codeString.match(/src="([^"]*)"/);
      return imgMatch ? imgMatch[1] : null;
    }
    const textMatch = codeString.match(/>([^<]+)</);
    if (textMatch) {
      return textMatch[1].trim();
    }
    const nestedMatch = codeString.match(/>\s*<[^>]+>([^<]+)</);
    return nestedMatch ? nestedMatch[1].trim() : 'Your Content';
  };

  const extractNestedElements = (codeString) => {
    const nestedElements = [];
    
    const divRegex = /<div[^>]*class="([^"]*)"[^>]*>([^<]+)<\/div>/g;
    let match;
    
    while ((match = divRegex.exec(codeString)) !== null) {
      nestedElements.push({
        classes: match[1],
        content: match[2].trim(),
        type: 'div'
      });
    }
    
    const elementRegex = /<(\w+)[^>]*class="([^"]*)"[^>]*>([^<]+)<\/\1>/g;
    while ((match = elementRegex.exec(codeString)) !== null) {
      if (match[1] === 'div') continue;
      nestedElements.push({
        classes: match[2],
        content: match[3].trim(),
        type: match[1]
      });
    }
    
    return nestedElements.length > 0 ? nestedElements : null;
  };

  const extractWrapperDiv = (codeString) => {
    const wrapperMatch = codeString.match(/<div[^>]*class="([^"]*)"[^>]*>\s*<(\w+)[^>]*class="([^"]*)"[^>]*>([^<]+)<\/\2>\s*<\/div>/);
    if (wrapperMatch) {
      return {
        wrapperClasses: wrapperMatch[1],
        innerType: wrapperMatch[2],
        innerClasses: wrapperMatch[3],
        content: wrapperMatch[4].trim()
      };
    }
    return null;
  };

  const classes = extractClasses(code);
  const content = extractContent(code);
  const nestedElements = extractNestedElements(code);
  const wrapperDiv = extractWrapperDiv(code);

  const renderPreview = () => {
    const className = classes;

    switch (exampleType) {
      case 'button':
        return (
          <button className={className}>
            {content || 'Click Me'}
          </button>
        );
      case 'image':
        const imgMatch = code.match(/<img[^>]*src="([^"]*)"[^>]*class="([^"]*)"[^>]*>/);
        if (imgMatch) {
          return (
            <img 
              src={imgMatch[1]}
              alt="Example"
              className={imgMatch[2]}
            />
          );
        }
        const bgMatch = className.match(/bg-(\w+)/);
        const roundedMatch = className.match(/rounded-(full|\w+)/);
        const sizeMatch = className.match(/(w-\w+|h-\w+)/g) || [];
        return (
          <div 
            className={`${className} ${sizeMatch.length === 0 ? 'w-32 h-32' : ''} flex items-center justify-center text-white font-bold`}
            style={{ 
              borderRadius: roundedMatch && roundedMatch[0].includes('full') ? '50%' : 
                          roundedMatch ? '0.5rem' : '0'
            }}
          >
            {!bgMatch && '🖼️'}
          </div>
        );
      case 'text':
        const hasTextAlign = className.includes('text-center') || className.includes('text-left') || className.includes('text-right');
        if (hasTextAlign && !code.includes('<div')) {
          const alignMatch = className.match(/text-(center|left|right)/);
          const alignClass = alignMatch ? alignMatch[0] : '';
          const otherClasses = className.replace(/text-(center|left|right)\s?/, '').trim();
          return (
            <div className={alignClass}>
              <p className={otherClasses}>
                {content || 'Your Text Here'}
              </p>
            </div>
          );
        }
        return (
          <p className={className}>
            {content || 'Your Text Here'}
          </p>
        );
      default:
        if (wrapperDiv) {
          const InnerTag = wrapperDiv.innerType || 'p';
          return (
            <div className={wrapperDiv.wrapperClasses}>
              <InnerTag className={wrapperDiv.innerClasses}>
                {wrapperDiv.content}
              </InnerTag>
            </div>
          );
        }
        if (nestedElements && nestedElements.length > 0) {
          return (
            <div className={className}>
              {nestedElements.map((el, idx) => {
                const Tag = el.type === 'div' ? 'div' : el.type || 'div';
                return (
                  <Tag key={idx} className={el.classes}>
                    {el.content}
                  </Tag>
                );
              })}
            </div>
          );
        }
        return (
          <div className={className}>
            {content || 'Your Content'}
          </div>
        );
    }
  };

  return (
    <div className="space-y-4">
      {title && <h4 className="text-xl font-bold mb-2">{title}</h4>}
      {description && <p className="mb-4 text-pink-800">{description}</p>}
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <p className="font-semibold mb-3 text-pink-900">✏️ Edit Your Code:</p>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-32 bg-white rounded-xl p-4 shadow text-sm font-mono border-2 border-pink-200 focus:border-barbie focus:outline-none resize-y"
            spellCheck={false}
          />
          <button
            onClick={() => setCode(defaultCode)}
            className="mt-2 text-sm text-barbie hover:underline"
          >
            🔄 Reset to Default
          </button>
        </div>

        <div>
          <p className="font-semibold mb-3 text-pink-900">👀 Live Preview:</p>
          <div className="bg-white rounded-xl p-6 shadow min-h-[120px] flex items-center justify-center border-2 border-dashed border-pink-200">
            {renderPreview()}
          </div>
        </div>
      </div>
    </div>
  );
}

/*
Author: Julliana Onor
Description: Interactive code editor component for the Tailwind CSS tutorial blog.
*/