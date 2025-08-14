import { createTicket } from "../controllers/tickets/create.js";
import { listTickets } from "../controllers/tickets/index.js";
import { updateTicket } from "../controllers/tickets/update.js";
import { updateTicketStatus } from "../controllers/tickets/updateStatus.js";
import { deleteTicket } from "../controllers/tickets/delete.js";

export const tickets = [
    {
        method: "POST",
        path: "/tickets",
        controller: createTicket,
    },
    {
        method: "GET",
        path: "/tickets",
        controller: listTickets,
    },
    {
        method: "PUT",
        path: "/tickets/:id",
        controller: updateTicket,
    },
    {
        method: "PATCH",
        path: "/tickets/:id/close",
        controller: updateTicketStatus,
    },
    {
        method: "DELETE",
        path: "/tickets/:id",
        controller: deleteTicket,
    }
]