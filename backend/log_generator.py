import random
import sys
from datetime import datetime, timedelta
from pathlib import Path

default_sizes = [5000, 10000, 20000, 50000, 100000]  
start_time = datetime(2026, 10, 10, 12, 0, 0)  
max_step_in_seconds = 3  
log_message = "Error: Service is down"  
output_dir = Path(__file__).resolve().parent.parent / "logs"  

# Fake log messages
fake_messages = [
    "Info: System check completed successfully.",
    "Warning: Low memory detected on server at 192.168.0.101.",
    "Error: Network connection lost with gateway 10.0.0.1.",
    "Info: User 'admin' logged in from 172.16.254.1.",
    "Error: Unable to access database at db.example.com.",
    "Warning: High CPU usage detected from process id 1579.",
    "Info: New software update available for domain controller.",
    "Error: File 'config.txt' not found in the directory on host example.net.",
    "Warning: Unauthorized access attempt detected from IP 198.51.100.14.",
    "Info: Backup completed with warnings for site www.example.org.",
    "Error: Printer 'OfficePrinter' at 203.0.113.5 not responding.",
    "Info: Security scan initiated for subnet 192.168.1.0/24.",
    "Warning: Disk space reaching capacity on www.datastorage.com.",
    "Error: Service 'WebServer' terminated unexpectedly on 192.168.2.110.",
    "Info: Email server connection restored for mx.example.com.",
    "Warning: Suspicious login attempt from 203.0.113.76 for user 'jdoe'.",
    "Error: Application 'AppService' crashed due to memory overflow on 10.10.1.200.",
    "Info: New user account 'lsmith' created for domain mydomain.com.",
    "Warning: System time out of sync by more than 5 minutes at ntp.mydomain.com.",
    "Error: Data synchronization failed between primarysite.com and backupsite.com.",
    "Info: Successful SQL database connection established with dbserver.example.com.",
    "Warning: SQL database login attempt failed for user 'dbuser' on database 'SalesDB'.",
    "Error: SQL database connection timeout for user 'appuser' on dbserver.internal.net.",
    "Info: SQL transaction completed successfully on database 'HRDB'.",
    "Warning: SQL query execution time exceeded threshold on database 'InventoryDB'.",
    "Error: Unable to establish SQL database connection with dbcluster.example.org due to network issues."
]

def generate_log_file(line_count):
    rng = random.Random(line_count) 
    file_path = output_dir / f"perf_{line_count}.log"
    timestamp = start_time
    with open(file_path, "w", encoding="utf-8") as log_file:
        for _ in range(line_count):
            timestamp += timedelta(seconds=rng.randint(1, max_step_in_seconds))
            if rng.randint(0, 9) < 2:
                message = log_message
            else:
                message = rng.choice(fake_messages)
            log_file.write(f"{timestamp.isoformat()}: {message}\n")
    return file_path


sizes = [int(arg) for arg in sys.argv[1:]] or default_sizes
output_dir.mkdir(exist_ok=True)
for size in sizes:
    path = generate_log_file(size)
    print(f"{path.name}: {size} lines, {path.stat().st_size / 2**20:.1f} MB")

print("Log generation completed.")
