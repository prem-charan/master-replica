<img width="889" height="214" alt="screenshot-2026-03-07_01-24-56" src="https://github.com/user-attachments/assets/b2c8c3a4-d59d-4667-a478-59036448c2ba" />


- implemented this master-replica design to learn about horizontal scaling
- all the writes from api server goes to master and reads go to replica
- master and replica are 2 mysql db instances that were created on the same machine (changed the server_id for replica), master on port 3306
  and replica on port 3307
- standard binary log replication is implemented between these
- internally it works using 3 threads,
  - first master writes date to the actual table, writes the event to the binary log
  - dump thread (on master) watches the binary log, when an new event has come, it immediately pushes it to the connected replica
  - slave IO thread (on replica) receives the push and updates it to the relay log (local file) - Slave_IO_Running=yes
  - slave sql thread (on replica) as soon as it sees the update in the relay log written by the IO thread, it runs the sql command
    locally on port 3307 - Slave_SQL_Running=yes
 
