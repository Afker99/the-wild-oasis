import CabinTable from "../features/cabins/CabinTable";

import Heading from "../ui/Heading";
import Row from "../ui/Row";
import TableOperations from "../ui/TableOperations";
import Filter from "../ui/Filter";
import SortBy from "../ui/SortBy";

import AddCabin from "../features/cabins/AddCabin";

function Cabins() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">All cabins</Heading>
        <TableOperations>
          <Filter
            filterField="discount"
            options={[
              { value: "all", label: "All" },
              { value: "no-discount", label: "No Discount" },
              { value: "with-discount", label: "With Discount" },
            ]}
          />

          <SortBy
            options={[
              { value: "name-asc", label: "Sort by name (a-z)" },
              { value: "name-desc", label: "Sort by name (z-a)" },
              { value: "regularPrice-asc", label: "Sort by price (low first)" },
              { value: "regularPrice-desc", label: "Sort by price (high first)" },
              { value: "maxCapacity-asc", label: "Sort by capacity (low first)" },
              { value: "maxCapacity-desc", label: "Sort by capacity (high first)" },
            ]}
          />
        </TableOperations>
      </Row>
      <Row>
        <CabinTable />
        <AddCabin />
      </Row>
    </>
  );
}

export default Cabins;
