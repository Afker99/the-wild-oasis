import CreateCabinForm from "./CreateCabinForm";

import Modal from "../../ui/Modal";
import Button from "../../ui/Button";

// function AddCabin() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   return (
//     <>
//       <Button onClick={() => setIsModalOpen(true)}>Add Cabin</Button>
//       {isModalOpen && (
//         <Modal onClose={() => setIsModalOpen(close)}>
//           <CreateCabinForm onCloseModal={() => setIsModalOpen(close)} />
//         </Modal>
//       )}
//     </>
//   );
// }

function AddCabin() {
  return (
    <Modal>
      <Modal.Open opens="cabin-form">
        <Button>Add new cabin</Button>
      </Modal.Open>
      <Modal.Window name="cabin-form">
        <CreateCabinForm />
      </Modal.Window>
    </Modal>
  );
}

export default AddCabin;
