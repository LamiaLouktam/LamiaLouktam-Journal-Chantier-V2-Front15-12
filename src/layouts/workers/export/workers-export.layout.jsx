import {useWorkersContext} from "../../../context/workers/workers.context.jsx";
import {useLoadingContext} from "../../../context/loading/loading.context.jsx";

import {Button} from "../../../components/ui/button.jsx";

import {FiDownload, FiLoader} from "react-icons/fi";

const WorkersExportLayout = () => {
    const {exportWorkers} = useWorkersContext();

    const {exportLoading} = useLoadingContext();

    const handleExportClick = async () => {
        await exportWorkers();
    }

    return (
        <Button
            variant="primaryOutline"
            className="justify-start gap-2 m-0"
            onClick={handleExportClick}
        >
            {
                exportLoading
                    ? <FiLoader className="me-2 animate-spin"/>
                    : <FiDownload/>
            }

            <span className="hidden md:inline">Télécharger</span>
        </Button>
    )
};

export default WorkersExportLayout;