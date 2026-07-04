import { useState } from "react"
import {Send,Paperclip} from "lucide-react"

export default function InputBar({onSend}){
  const[text,setText]=useState("")

  function handleSend(){ 
    if(!text.trim()) return
    onSend(text)
    setText("")
   }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }
   
  return (
    <div className="px-5 py-3.5 bg-white border-t border-[#ebe9e1]">
      <div className="flex items-center gap-2.5 bg-[#f8f7f4] border border-[#e2e0d8] rounded-xl px-3 py-2">

        <button className="text-[#9a9890] hover:text-[#534AB7] transition-colors flex">
          <Paperclip size={18} />
        </button>

        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask any legal question in your language..."
          className="flex-1 bg-transparent border-none outline-none text-sm text-[#2d2d35] placeholder-[#b8b6ae]"
        />

        <button
          onClick={handleSend}
          className="w-8 h-8 bg-[#7F77DD] hover:bg-[#6c65c4] rounded-lg flex items-center justify-center shrink-0 transition-colors">
          <Send size={14} color="white" />
        </button>

      </div>
      <p className="text-center text-[10px] text-[#b8b6ae] mt-2">
        Nyaya AI can make mistakes. Consult a lawyer for serious matters.
      </p>
    </div>
  )
}


