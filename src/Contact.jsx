import { useState } from 'react';

export default function Contact() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [sent, setSent] = useState(false)

    function onSubmit(e){
        e.preventDefault();
        e.stopPropagation();
        setSent(true);

        fetch("https://formcarry.com/s/SiFQYAtBKlt", {
            method: 'POST',
            headers: { 
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, message })
        })
        .then(response => response.json())
        .then(response => {
        if (response.code === 200) {
            alert("We received your submission, thank you!");
        }
        else if(response.code === 422){
            // Field validation failed
            setError(response.message)
        }
        else {
            // other error from formcarry
            setError(response.message)
        }
        })
        .catch(error => {
        // request related error.
        setError(error.message ? error.message : error);
        });

        setSent(false);
    }


    return (
        <form className="flex flex-col font-mono w-[min(80%,750px)] gap-3" onSubmit={(e) => onSubmit(e)}>
            <div className="flex flex-col gap-0.5">
                <label htmlFor="name">
                    {/* <svg xmlns="http://www.w3.org/2000/svg" width="2rem" height="2rem" className="" viewBox="0 0 16 16">
                        <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
                    </svg> */}
                    Name
                    <sup className='text-red-500'>*</sup>
                </label>
                <input 
                    type="text" 
                    value={name}
                    required 
                    onChange={(e) => setName(e.target.value)} 
                    id="name"
                    placeholder="Name" 
                    className="bg-lighter border-2 border-neutral-500 px-2 py-1 w-full"
                />
            </div>
            <div className="flex flex-col gap-0.5">
                <label htmlFor="email">
                    {/* <svg xmlns="http://www.w3.org/2000/svg" width="2rem" height="2rem" className='p-1' viewBox="0 0 16 16">
                        <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z"/>
                    </svg> */}
                    Email
                    <sup className='text-red-500'>*</sup>
                </label>
                <input 
                    type="email" 
                    value={email}
                    required 
                    onChange={(e) => setEmail(e.target.value)} 
                    id="email" 
                    placeholder="Email"
                    className="bg-lighter border-2 border-neutral-500 px-2 py-1 w-full autofill:bg-green-500 "
                />
            </div>
            <div className="flex flex-col gap-0.5">
                <label htmlFor="message">
                    {/* <svg xmlns="http://www.w3.org/2000/svg" width="2rem" height="2rem" className='p-1' viewBox="0 0 16 16">
                        <path d="M2.678 11.894a1 1 0 0 1 .287.801 11 11 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8 8 0 0 0 8 14c3.996 0 7-2.807 7-6s-3.004-6-7-6-7 2.808-7 6c0 1.468.617 2.83 1.678 3.894m-.493 3.905a22 22 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a10 10 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105"/>
                    </svg> */}
                    Message
                    <sup className='text-red-500'>*</sup>
                </label>
                <textarea 
                    value={message} 
                    onChange={(e) => setMessage(e.target.value)} 
                    required
                    id="message" 
                    rows="4"
                    placeholder="Enter your message..."
                    className="border-2 border-neutral-500 bg-lighter p-2 resize-none w-full scrollbar-thumb-neutral-500"
                />
            </div>
            <div className="flex mt-2">
                <button type="submit" id="send" className="flex bg-blue-600 hover:bg-blue-700 active:scale-[99%] text-lighter w-full p-2 justify-center items-center gap-1 cursor-pointer">
                    Send
                    <svg xmlns="http://www.w3.org/2000/svg" width="1.5rem" height="1.5rem" fill='currentColor' className="p-1" viewBox="0 0 16 16">
                        <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z"/>
                    </svg>
                </button>
            </div>
        </form>
    )
}