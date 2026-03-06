<img width="889" height="214" alt="screenshot-2026-03-07_01-24-56" src="https://github.com/user-attachments/assets/b2c8c3a4-d59d-4667-a478-59036448c2ba" />
<img width="889" height="214" alt="screenshot-2026-03-07_01-24-56" src="https://github.com/user-attachments/assets/b2c8c3a4-d59d-4667-a478-59036448c2ba" />
<img width="889" height="214" alt="image" src="https://github.com/user-attachments/assets/4ee35a24-1f3e-4037-b77e-6f2a26352af4" />
<img width="889" height="214" alt="image" src="https://github.com/user-attachments/assets/4ee35a24-1f3e-4037-b77e-6f2a26352af4" />



- implemented this master-replica design to learn about horizontal scaling
- all the writes from api server goes to master and reads go to replica
- master and replica are 2 mysql db instances that were created on the same machine (changed the server_id for replica), master on port 3306
  and replica on port 3307
- standard binary log replication is implemented between these
