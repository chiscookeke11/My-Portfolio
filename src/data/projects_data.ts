import type { Projects } from "../types/types";
import { project_data as sharedProjectData } from "../../shared/projects-data.js";

// Keep the existing typed frontend export while sharing one data source with the API.
export const project_data: Projects[] = sharedProjectData as Projects[];
