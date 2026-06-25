import ReactDiffViewer from "react-diff-viewer-continued";
export default function DiffViewer({
    oldCode,newCode,
}){
    return (
        <div className="mt-8">
            <h2 className="text-xl font-bold mb-4">AI suggested Improvements</h2>
            <ReactDiffViewer oldValue={oldCode} newValue={newCode} splitView={true}/>
        </div>

    )
}