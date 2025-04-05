import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  AlertCircle,
  MoreVertical,
  Eye,
  X,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  FilterSide,
  FilterStatus,
  OrderResponse,
} from "@/features/trading/types/TradeTypes";
import { useTradeActions } from "@/features/trading/hooks/useTradeActions";
import TradeDetailsModal from "./TradeDetails";

export default function TradeHistory() {
  const {
    isLoading,
    error,
    orders,
    fetchOrders,
    cancelOrder,
    cancelAllOrders,
  } = useTradeActions();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSide, setFilterSide] = useState<FilterSide>("all");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
  const [selectedOrderId, setSelectedOrderId] = useState<string | undefined>();
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const itemsPerPage = 5;

  useEffect(() => {
    fetchOrders();
  }, []);

  // Filter orders based on search term and filters
  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.symbol
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesSide = filterSide === "all" || order.side === filterSide;
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "filled" && order.status === "filled") ||
      (filterStatus === "open" &&
        ["new", "partially_filled"].includes(order.status)) ||
      (filterStatus === "canceled" && order.status === "canceled");
    return matchesSearch && matchesSide && matchesStatus;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Format date for display
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";

    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    }).format(date);
  };

  // Calculate order statistics
  const buyOrders = orders.filter((order) => order.side === "buy");
  const sellOrders = orders.filter((order) => order.side === "sell");
  const filledOrders = orders.filter((order) => order.status === "filled");

  const calculateTotal = (ordersList: OrderResponse[]) => {
    return ordersList.reduce((sum, order) => {
      const qty = parseFloat(order.filled_qty);
      const price = parseFloat(order.filled_avg_price || "0");
      return sum + qty * price;
    }, 0);
  };

  const viewTradeDetails = (orderId: string) => {
    setSelectedOrderId(orderId);
    setIsDetailsModalOpen(true);
  };

  return (
    <div className="grid gap-6 max-w-7xl w-full">
      <div className="flex items-center justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-1"
          onClick={fetchOrders}
        >
          <RefreshCw className="h-4 w-4" />
          <span>Refresh</span>
        </Button>
        <Button
          variant="destructive"
          size="sm"
          className="flex items-center gap-1"
          onClick={cancelAllOrders}
        >
          <span>Cancel All Orders</span>
        </Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader className="pb-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle>Orders</CardTitle>
              <CardDescription>
                View and manage your paper trading orders
              </CardDescription>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative">
                <Input
                  placeholder="Search symbol..."
                  className="w-full sm:w-60"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div>
                    <Button
                      variant="outline"
                      className="flex items-center gap-1"
                    >
                      <Filter className="h-4 w-4" />
                      <span>
                        {filterSide === "all"
                          ? "All Orders"
                          : filterSide === "buy"
                            ? "Buy Orders"
                            : "Sell Orders"}
                      </span>
                      <ChevronDown className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setFilterSide("all")}>
                    All Orders
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterSide("buy")}>
                    Buy Orders
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterSide("sell")}>
                    Sell Orders
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div>
                    <Button
                      variant="outline"
                      className="flex items-center gap-1"
                    >
                      <Filter className="h-4 w-4" />
                      <span>
                        Status: {filterStatus === "all" ? "All" : filterStatus}
                      </span>
                      <ChevronDown className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setFilterStatus("all")}>
                    All Statuses
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus("filled")}>
                    Filled
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus("open")}>
                    Open
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus("canceled")}>
                    Canceled
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="flex flex-col justify-center items-center h-64 text-muted-foreground">
              <p className="mb-2">No orders found</p>
              <p className="text-sm">Try changing your search or filters</p>
            </div>
          ) : (
            <div className="rounded-md border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Symbol</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Quantity</TableHead>
                    <TableHead className="text-right">Filled</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                    <TableHead className="w-10">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedOrders.map((order) => (
                    <TableRow
                      key={order.id}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => viewTradeDetails(order.id)}
                    >
                      <TableCell className="font-medium">
                        {order.symbol}
                      </TableCell>
                      <TableCell>{formatDate(order.created_at)}</TableCell>
                      <TableCell>
                        <div
                          className={`flex items-center gap-1 ${
                            order.side === "buy"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {order.side === "buy" ? (
                            <ArrowDownRight className="h-4 w-4" />
                          ) : (
                            <ArrowUpRight className="h-4 w-4" />
                          )}
                          <span className="capitalize">
                            {order.side} {order.type}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        {parseFloat(order.qty).toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        {parseFloat(order.filled_qty).toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        {order.filled_avg_price
                          ? `$${parseFloat(order.filled_avg_price).toFixed(2)}`
                          : order.limit_price
                            ? `$${parseFloat(order.limit_price).toFixed(2)}`
                            : "Market"}
                      </TableCell>
                      <TableCell className="text-right">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                            order.status === "filled"
                              ? "bg-green-100 text-green-800"
                              : order.status === "canceled" ||
                                  order.status === "expired" ||
                                  order.status === "rejected"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {order.status.replace("_", " ")}
                        </span>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            asChild
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </div>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={(e) => {
                                e.stopPropagation();
                                viewTradeDetails(order.id);
                              }}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              <span>View Details</span>
                            </DropdownMenuItem>
                            {["new", "accepted", "partially_filled"].includes(
                              order.status
                            ) && (
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  cancelOrder(order.id);
                                }}
                              >
                                <X className="mr-2 h-4 w-4" />
                                <span>Cancel Order</span>
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Pagination */}
          {!isLoading && filteredOrders.length > 0 && (
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-muted-foreground">
                Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                {Math.min(currentPage * itemsPerPage, filteredOrders.length)} of{" "}
                {filteredOrders.length} orders
              </p>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="text-sm">
                  {currentPage} of {totalPages || 1}
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages || totalPages === 0}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orders.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Filled: {filledOrders.length} / Open:{" "}
              {
                orders.filter((o) =>
                  ["new", "partially_filled"].includes(o.status)
                ).length
              }
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Buy Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {buyOrders.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Total: $
              {calculateTotal(
                buyOrders.filter((o) => o.filled_avg_price)
              ).toFixed(2)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Sell Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {sellOrders.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Total: $
              {calculateTotal(
                sellOrders.filter((o) => o.filled_avg_price)
              ).toFixed(2)}
            </p>
          </CardContent>
        </Card>
      </div>

      <TradeDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        orderId={selectedOrderId}
      />
    </div>
  );
}
