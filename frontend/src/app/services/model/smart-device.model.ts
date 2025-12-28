import { Category } from "./category.model";

/**
 * Model representing a Smart Device in the home automation system.
 *
 * @author Medori42
 */
export class SmartDevice {
    id?: number;
    name?: string;
    description?: string;
    status?: boolean;
    photo?: string;
    category: Category = new Category();
}
