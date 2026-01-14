import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";

const BookingModal = ({ children }: { children: React.ReactNode }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Book a Session</DialogTitle>
        </DialogHeader>
        {/* Placeholder for booking form, payment, and confirmation */}
        <div className="py-8">
          <p>Booking form will go here.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
