import { formatCurrency } from '../utils/helpers';

class PDFService {
  // Generate PDF for single order
  generateOrderPDF(order) {
    const printWindow = window.open('', '_blank');
    const html = this.generateOrderHTML(order);
    
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
  }

  // Generate HTML for single order
  generateOrderHTML(order) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Order #${order.id} - Invoice</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
          .header { text-align: center; margin-bottom: 40px; border-bottom: 3px solid #16a34a; padding-bottom: 20px; }
          .company-name { font-size: 32px; font-weight: bold; color: #16a34a; margin-bottom: 5px; }
          .tagline { color: #666; font-size: 14px; }
          .invoice-info { display: flex; justify-content: space-between; margin-bottom: 30px; }
          .invoice-box { background: #f9fafb; padding: 15px; border-radius: 8px; }
          .invoice-box h3 { font-size: 14px; color: #666; margin-bottom: 8px; }
          .invoice-box p { margin: 5px 0; font-size: 14px; }
          .order-id { font-size: 24px; font-weight: bold; color: #16a34a; }
          .section { margin-bottom: 30px; }
          .section-title { font-size: 18px; font-weight: bold; margin-bottom: 15px; color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          th { background: #f3f4f6; padding: 12px; text-align: left; font-weight: 600; border: 1px solid #e5e7eb; }
          td { padding: 12px; border: 1px solid #e5e7eb; }
          .text-right { text-align: right; }
          .total-row { background: #f9fafb; font-weight: bold; font-size: 16px; }
          .status-badge { display: inline-block; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
          .status-PENDING { background: #fef3c7; color: #92400e; }
          .status-CONFIRMED { background: #dbeafe; color: #1e40af; }
          .status-SHIPPED { background: #e9d5ff; color: #6b21a8; }
          .status-DELIVERED { background: #d1fae5; color: #065f46; }
          .status-CANCELLED { background: #fee2e2; color: #991b1b; }
          .footer { margin-top: 50px; text-align: center; color: #666; font-size: 12px; border-top: 1px solid #e5e7eb; padding-top: 20px; }
          @media print { body { padding: 20px; } }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="company-name">🌿 VISHWARAKSHA</div>
          <div class="tagline">Naturally Nourishing Your Health</div>
        </div>

        <div class="invoice-info">
          <div class="invoice-box">
            <h3>ORDER DETAILS</h3>
            <p class="order-id">#${order.id}</p>
            <p><strong>Date:</strong> ${new Date(order.orderDate).toLocaleDateString('en-IN', { 
              year: 'numeric', month: 'long', day: 'numeric' 
            })}</p>
            <p><strong>Status:</strong> <span class="status-badge status-${order.status}">${order.status}</span></p>
          </div>

          <div class="invoice-box">
            <h3>CUSTOMER INFORMATION</h3>
            <p><strong>${order.user?.name || 'N/A'}</strong></p>
            <p>${order.user?.email || ''}</p>
            <p>${order.deliveryPhone}</p>
          </div>

          <div class="invoice-box">
            <h3>DELIVERY ADDRESS</h3>
            <p>${order.deliveryAddress}</p>
            <p>${order.deliveryCity}, ${order.deliveryPinCode}</p>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Order Items</div>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th class="text-right">Price</th>
                <th class="text-right">Quantity</th>
                <th class="text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              ${order.items?.map(item => `
                <tr>
                  <td>${item.product?.name || 'Product'}</td>
                  <td class="text-right">${formatCurrency(item.price)}</td>
                  <td class="text-right">${item.quantity}</td>
                  <td class="text-right">${formatCurrency(item.price * item.quantity)}</td>
                </tr>
              `).join('')}
              <tr class="total-row">
                <td colspan="3" class="text-right">TOTAL</td>
                <td class="text-right">${formatCurrency(order.totalAmount)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="section">
          <div class="section-title">Payment Information</div>
          <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
          <p><strong>Payment Status:</strong> ${order.paymentStatus || 'PENDING'}</p>
        </div>

        <div class="footer">
          <p><strong>Manufactured By:</strong> Sri Raghavendra Soap Nut Works</p>
          <p>Siddanahalli, Madhugiri (Taluk), Tumkur - 572175, Karnataka</p>
          <p>Phone: 7019327963 / 9353092862 | Email: vishwararaksha.com@gmail.com</p>
          <p style="margin-top: 15px;">Thank you for your business!</p>
        </div>
      </body>
      </html>
    `;
  }

  // Generate PDF for multiple orders
  generateBulkOrdersPDF(orders, filename = 'orders.pdf') {
    const printWindow = window.open('', '_blank');
    const html = this.generateBulkOrdersHTML(orders);
    
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
  }

  // Generate HTML for bulk orders
  generateBulkOrdersHTML(orders) {
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    const dateRange = orders.length > 0 
      ? `${new Date(orders[orders.length - 1].orderDate).toLocaleDateString('en-IN')} - ${new Date(orders[0].orderDate).toLocaleDateString('en-IN')}`
      : 'N/A';

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Orders Report</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
          .header { text-align: center; margin-bottom: 30px; }
          .company-name { font-size: 32px; font-weight: bold; color: #16a34a; }
          .report-title { font-size: 24px; margin-top: 10px; color: #1f2937; }
          .summary { display: flex; justify-content: space-around; margin: 30px 0; }
          .summary-box { background: #f9fafb; padding: 20px; border-radius: 8px; text-align: center; }
          .summary-label { font-size: 14px; color: #666; margin-bottom: 8px; }
          .summary-value { font-size: 24px; font-weight: bold; color: #16a34a; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }
          th { background: #f3f4f6; padding: 10px; text-align: left; font-weight: 600; border: 1px solid #e5e7eb; }
          td { padding: 10px; border: 1px solid #e5e7eb; }
          .status-badge { display: inline-block; padding: 4px 8px; border-radius: 12px; font-size: 10px; font-weight: 600; }
          .status-PENDING { background: #fef3c7; color: #92400e; }
          .status-CONFIRMED { background: #dbeafe; color: #1e40af; }
          .status-SHIPPED { background: #e9d5ff; color: #6b21a8; }
          .status-DELIVERED { background: #d1fae5; color: #065f46; }
          .status-CANCELLED { background: #fee2e2; color: #991b1b; }
          .footer { margin-top: 40px; text-align: center; font-size: 12px; color: #666; }
          @media print { body { padding: 20px; } }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="company-name">🌿 VISHWARAKSHA</div>
          <div class="report-title">Orders Report</div>
          <p style="color: #666; margin-top: 10px;">Date Range: ${dateRange}</p>
        </div>

        <div class="summary">
          <div class="summary-box">
            <div class="summary-label">Total Orders</div>
            <div class="summary-value">${orders.length}</div>
          </div>
          <div class="summary-box">
            <div class="summary-label">Total Revenue</div>
            <div class="summary-value">${formatCurrency(totalRevenue)}</div>
          </div>
          <div class="summary-box">
            <div class="summary-label">Average Order</div>
            <div class="summary-value">${formatCurrency(totalRevenue / orders.length || 0)}</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Phone</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${orders.map(order => `
              <tr>
                <td>#${order.id}</td>
                <td>${new Date(order.orderDate).toLocaleDateString('en-IN')}</td>
                <td>${order.user?.name || 'N/A'}</td>
                <td>${order.deliveryPhone}</td>
                <td>${formatCurrency(order.totalAmount)}</td>
                <td>${order.paymentMethod}</td>
                <td><span class="status-badge status-${order.status}">${order.status}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="footer">
          <p>Generated on ${new Date().toLocaleString('en-IN')}</p>
          <p style="margin-top: 10px;"><strong>VISHWARAKSHA</strong> - Naturally Nourishing Your Health</p>
        </div>
      </body>
      </html>
    `;
  }
}

export const pdfService = new PDFService();