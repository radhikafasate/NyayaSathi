import logo from '../assets/logo.svg'

const Languages=['English','हिंदी', 'मराठी', 'தமிழ்']

const Sample_Chats=[
  'What is Section 498A IPC?',
  'How to file RTI application',
  'Consumer complaint process',
  'Tenant rights in Maharashtra',
]

export default function Sidebar({activelang,onLangChange}){
    return(
       <aside className="w-80 lg:w-85 bg-[#1a1a2e] flex flex-col shrink-0 ">
        <div className="p-5 flex-1 m-1 relative">
            <div className="flex items-center gap-5 mb-10">
                <div className='w-12 h-12'><img className='rounded-xl' src={logo} alt="Logo" /></div>
                <div>
                    <div className="text-white text-lg font-bold">NyayaSathi</div>
                    <div className="text-[#8b8ba7] text-[10px]">Free Legal Assistant</div>
                </div>
            </div>    

                <button className="w-full py-2 px-4 bg-[#978ff4] hover:bg-[#6c65c4] cursor-pointer text-white rounded-xl text-sm font-medium text-left mb-5 transition-colors">
          +  New conversation</button>

            <div className="text-[#8b8ba7] text-[12px] uppercase tracking-widest mb-2">Recent</div>    
            
            {Sample_Chats.map((chat,index)=>(
                <div key={index} className={`px-3 py-2 rounded-lg cursor-pointer text-sm mb-1 truncate transition-colors ${index===0 ? 'text-white bg-[#343455]' : 'text-[#c8c8d8] hover:bg-[#252538]'}`}>
                    {chat}
                </div>
            ))} 

            <div className="absolute bottom-2 p-4 border-t border-[#2d2d4a]">
                <div className="text-[#8b8ba7] text-[10px] uppercase tracking-widest mb-2">Language</div>    
                <div className="flex flex-wrap gap-1.5">
          {Languages.map(lang => (
            <button
              key={lang}
              onClick={() => onLangChange(lang)}
              className={`px-2.5 py-1 rounded-full text-[11px] border-none cursor-pointer transition-colors
                ${activelang === lang
                  ? 'bg-[#7F77DD] text-white'
                  : 'bg-[#2d2d4a] text-[#c8c8d8] hover:bg-[#3a3a5a]'
                }`}>
              {lang}
            </button>
          ))}
        </div>
            </div>  
        </div>
       </aside>
       )
}