const urlList=document.getElementById("url-list")
const button=document.getElementById("btn")

chrome.tabs.query({currentWindow: true}, tabs=>{
    const urls=tabs.map(tab=>tab.url)
    urlList.textContent=urls.join("\n")
})

button.addEventListener("click", ()=>{
    button.textContent="copied"
    setTimeout(()=>{
        button.textContent="copy"
    }, 3000);
    navigator.clipboard.writeText(urlList.textContent)
})