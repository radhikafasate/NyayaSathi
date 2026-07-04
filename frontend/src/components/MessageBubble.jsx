import React from 'react'

export default function MessageBubble({ message}) {
  const isUser=message.role==='user'
  return (
    <div className={`flex gap-2.5 items-start ${isUser ? 'flex-row-reverse':'flex-row'}`}>
      
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${isUser?'bg-[#1D9375]':'bg-[#7F77DD]'}`}>{isUser?'Y':'N'}</div>
      
      <div className={`max-w-[72%] px-4 py-3 text-sm leading-relaxed
        ${isUser
          ? 'bg-[#7F77DD] text-white rounded-[14px_4px_14px_14px]'
          : 'bg-white text-[#2d2d35] border border-[#ebe9e1] rounded-[4px_14px_14px_14px]'
        }`}>

        {message.typing ? (
          <div className="flex gap-1 items-center py-1">
            {[0, 1, 2].map(i => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#9a9890] animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        ) : (
          message.content
        )}

         {!isUser && message.source && !message.typing && (
          <div className="mt-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#f0effe] rounded-full text-[11px] text-[#534AB7]">
              📖 {message.source}
            </span>
          </div>
        )}
          
      </div>

    </div>
  )
}

