import Modal from "@/app/components/Modal";
import NewsDetails from "@/app/components/NewsDetails";

const NewsModal = ({ params }) => {
  return (
    <Modal>
      <NewsDetails params={params} />
    </Modal>
  );
};

export default NewsModal;
