<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Student Bill</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: white; }
        .header { text-align: center; margin-bottom: 30px; }
        .bill-info { margin-bottom: 20px; }
        .student-info { margin-bottom: 15px; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        .summary { 
            margin-top: 20px;
            padding: 15px;
            border: 1px solid #ddd;
            background-color: #f9f9f9;
        }
        .summary p {
            margin: 8px 0;
        }
        .total { 
            font-size: 20px;
            font-weight: bold;
            color: #d32f2f;
            border-top: 2px solid #ddd;
            padding-top: 10px;
            margin-top: 10px;
        }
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
        <button onclick="window.print()">Print Bill</button>
    </div>
    <div class="header">
        <h1>STUDENT BILL</h1>
        <p>Bill #: {{ $bill_number }}</p>
        <p>Date: {{ $date }}</p>
    </div>

    <div class="bill-info">
        <div class="student-info">
            <h3>Student Information</h3>
            <p><strong>Name:</strong> {{ $student->full_name }}</p>
            <p><strong>Class:</strong> {{ $student->classroom->name ?? 'N/A' }}</p>
            <p><strong>Email:</strong> {{ $student->email }}</p>
            <p><strong>Phone:</strong> {{ $student->phone }}</p>
        </div>

        <h3>Fee Details</h3>
        <table>
            <thead>
                <tr>
                    <th>Description</th>
                    <th>Amount</th>
                </tr>
            </thead>
            <tbody>
                @foreach($fees as $fee)
                <tr>
                    <td>{{ $fee->description }}</td>
                    <td>${{ number_format($fee->amount, 2) }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>

        <div class="summary">
            <p><strong>Current Term Charges:</strong> ${{ number_format($total_amount, 2) }}</p>
            <p><strong>Amount Paid:</strong> ${{ number_format($paid_amount, 2) }}</p>
            <p><strong>Current Term Balance:</strong> ${{ number_format($balance, 2) }}</p>
            <p><strong>Previous Outstanding Balance:</strong> ${{ number_format($outstanding_balance, 2) }}</p>
            <p class="total"><strong>Total Amount Due:</strong> ${{ number_format($total_due, 2) }}</p>
        </div>
    </div>

    <div class="footer">
        <p>Please make payment by the due date to avoid late fees.</p>
        <p>This is a computer-generated bill.</p>
    </div>
    <script>
        window.onload = function() {
            document.title = 'Bill-{{ $bill_number }}';
        };
    </script>
</body>
</html>