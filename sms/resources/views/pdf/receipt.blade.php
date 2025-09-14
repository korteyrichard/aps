<!DOCTYPE html>
<html>
<head>
                <p><strong>Class:</strong> {{ $payment->student->classroom->name ?? 'N/A' }}</p>
            </div>

        <div class="payment-info">
            <h3>Payment Details</h3>
            <p><strong>Fee Description:</strong> {{ $payment->bill->description }}</p>charset="utf-8">
    <title>Payment Receipt</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: white; }
        .header { text-align: center; margin-bottom: 30px; }
        .receipt-info { margin-bottom: 20px; }
        .student-info, .payment-info { margin-bottom: 15px; }
        .amount { font-size: 18px; font-weight: bold; }
        .footer { margin-top: 30px; text-align: center; font-size: 12px; }
        .print-btn { margin: 20px 0; text-align: center; }
        .print-btn button { padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer; }
        @media print {
            .print-btn { display: none; }
            body { margin: 0; }
        }
    </style>
</head>
<body>
    <div class="print-btn">
        <button onclick="window.print()">Print Receipt</button>
    </div>
    <div class="header">
        <h1>PAYMENT RECEIPT</h1>
        <p>Receipt #: {{ $receipt_number }}</p>
        <p>Date: {{ $date }}</p>
    </div>

    <div class="receipt-info">
        <div class="student-info">
            <h3>Student Information</h3>
            <p><strong>Name:</strong> {{ $payment->student->full_name }}</p>
            <p><strong>Class:</strong> {{ $payment->bill->classroom->name ?? 'N/A' }}</p>
        </div>

        <div class="payment-info">
            <h3>Payment Details</h3>
            <p><strong>Fee Description:</strong> {{ $payment->bill->description }}</p>
            <p><strong>Payment Date:</strong> {{ $payment->payment_date->format('Y-m-d') }}</p>
            <p class="amount"><strong>Amount Paid:</strong> ${{ number_format($payment->amount_paid, 2) }}</p>
        </div>
    </div>

    <div class="footer">
        <p>Thank you for your payment!</p>
        <p>This is a computer-generated receipt.</p>
    </div>
    <script>
        // Auto-focus for better printing experience
        window.onload = function() {
            document.title = 'Receipt-{{ $receipt_number }}';
        };
    </script>
</body>
</html>