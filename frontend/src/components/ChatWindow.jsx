import {useState,useRef,useEffect} from 'react'
import {Upload} from 'lucide-react'
import MessageBubble from './MessageBubble'
import InputBar from './InputBar'

const Quick_Questions=[
  '📄 How do I file an RTI?',
  '⚖️ What is Section 498A?',
  '🏠 What are tenant rights?',
  '🛒 How to file consumer complaint?',
]

const Welcome_Message={
  id: 1,
  role: 'ai',
  content: 'Hello! I am Nyaya AI, your free legal assistant. Ask me anything about Indian law — RTI, IPC, consumer rights, tenant rights, and more.',
  source: null,
}

export default function ChatWindow ({activeLang}){
  const [messages,setMessages]=useState([Welcome_Message])
  const [showWelcome,setShowWelcome]=useState(true) 
  const bottomRef=useRef(null)

  useEffect(()=>{
    bottomRef.current?.scrollIntoView({behavior:'smooth'})
  }, [messages])

  function handleSend(text){
    setShowWelcome(false)
    const userMsg={id:Date.now(),role:'user',content:text}
    const typingMsg={id:Date.now()+1,role:'ai',typing:true}

    setMessages(prev=>[...prev,userMsg,typingMsg])

    setTimeout(()=>{
      setMessages(prev=>prev.map(m=>
        m.typing?{
          id:m.id,
          role:'ai',
          content:'The AI engine will be connected in the next step. For now the UI is fully working — great job building this!',
          source:'Indian Penal Code · Page 4',
      }:m))
  },2000)
    
  }
  return (
    <div className='flex flex-col flex-1 min-w-0'>
      <div className="px-5 py-3.5 bg-white border-b border-[#ebe9e1] flex items-center justify-between">
        <div>
          <div className="font-bold text-[#1a1a2e]">Nyaya AI</div>
          <div className="text-[13px] text-[#9a9890] mt-0.5">
            Answering in: <span className="text-[#534AB7] font-medium">{activeLang}</span>
          </div>
        </div>
        <button className="flex items-center gap-1.5 px-3.5 py-2.5 bg-[#f0effe] text-[#534AB7] border border-[#c5bff5] rounded-lg text-xs hover:bg-[#e4e0fc] transition-colors">
          <Upload size={15} /> Upload document
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-3.5">
        {showWelcome && (
          <div className="flex flex-col items-center justify-center flex-1 text-center py-8">
            <div className="w-14 h-14 bg-[#f0effe] rounded-2xl flex items-center justify-center text-3xl mb-4">⚖️</div>
            <h2 className="text-lg font-bold text-[#1a1a2e] mb-2">How can I help you today?</h2>
            <p className="text-sm text-[#9a9890] max-w-xs mb-6">
              Ask any legal question in your language. I'll explain it in simple terms.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {Quick_Questions.map(q => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="px-4 py-2 bg-white border border-[#e2e0d8] rounded-full text-xs text-[#534AB7] hover:border-[#7F77DD] hover:bg-[#f0effe] transition-colors cursor-pointer">
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}  

        {messages.map(msg=>(
          <MessageBubble key={msg.id} message={msg}/>
        ))}
        <div ref={bottomRef} />
      </div>
      <InputBar onSend={handleSend}/>
    </div>
  )

}

