import React, { useState, useCallback, useEffect,useRef } from "react";

function Pass() {
  const [length, setLength] = useState(8);
  const [password, setPassword] = useState("");
  const [numAllow, setNumAllow] = useState(true);
  const [charAllow, setCharAllow] = useState(false);
  const [showToast, setShowToast] = useState(false);


  ///useRef hook

  const passRef = useRef(null)

  const generatePassword = useCallback(() => {
    let pass = "";
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numAllow) chars += "0123456789";
    if (charAllow) chars += "!@#$%^&*()-_=+[]{}|;:,.<>/?~";

    for (let i = 0; i < length; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setPassword(pass);
  }, [length, numAllow, charAllow]);


   const CopyPass = useCallback(()=>{
    passRef.current?.select()
    window.navigator.clipboard.writeText(password);

    setShowToast(true)
    setTimeout(() => {
      setShowToast(false)
    }, 2000);
  } , [password])

  useEffect(()=>{
    generatePassword()
  },[length, numAllow, charAllow,generatePassword])


  return (
   <div className="min-h-screen flex items-center justify-center bg-[#0f1115] px-4">
  <div className="w-full max-w-md rounded-2xl bg-[#161a20] border border-white/5 shadow-xl p-6 sm:p-8">

    {/* Title */}
    <h1 className="text-center text-2xl sm:text-3xl font-medium tracking-wide text-[#e6c87a] mb-8">
      Password Generator
    </h1>

    {/* Output */}
    <div className="flex items-center gap-3 mb-8">
      <input
        type="text"
        value={password}
        readOnly
        placeholder="Generated password"
        className="w-full px-4 py-2.5 rounded-lg bg-[#f5f6f7] text-[#1a1a1a] font-mono text-sm sm:text-base outline-none focus:ring-2 focus:ring-[#e6c87a]/40 transition"
        ref={passRef}
      />

      <button
        onClick={()=>{
          CopyPass()
        }}
        className="shrink-0 h-11 px-5 rounded-lg bg-[#1f2933] hover:bg-[#27323f] active:scale-95 transition text-[#e6c87a] text-sm sm:text-base font-medium border border-white/10"
      >
        Copy
      </button>
    </div>

    {/* Length */}
    <div className="mb-8">
      <div className="flex justify-between items-center mb-2 text-sm text-zinc-400">
        <span>Password Length</span>
        <span className="text-[#e6c87a] font-medium">{length}</span>
      </div>
      <input
        type="range"
        min={8}
        max={20}
        value={length}
        onChange={(e) => setLength(e.target.value)}
        className="w-full accent-[#e6c87a]"
      />
    </div>

    {/* Options */}
    <div className="flex flex-col sm:flex-row gap-5 text-sm text-zinc-400">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={numAllow}
          onChange={() => setNumAllow((prev) => !prev)}
          className="accent-[#e6c87a]"
        />
        Include Numbers
      </label>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={charAllow}
          onChange={() => setCharAllow((prev) => !prev)}
          className="accent-[#e6c87a]"
        />
        Special Characters
      </label>
    </div>

  </div>
  {showToast && (
  <div className="fixed bottom-6 right-6 z-50">
    <div className="bg-[#161a20] border border-white/10 text-[#e6c87a] px-4 py-3 rounded-lg shadow-xl text-sm transition-all duration-300">
      Password copied to clipboard
    </div>
  </div>
)}

</div>

  );
}

export default Pass;
