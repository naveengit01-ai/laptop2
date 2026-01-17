export function Pdfs(){
const pdf=()=>{
    const link=document.createElement("a");
    link.href="./src/BUTTONS/Cart/NAVEEN.pdf";
    link.download="pdf.pdf";
    link.click();
};

    return(
        <div>
            <button onClick={pdf}>Download</button>
        </div>
    );
}