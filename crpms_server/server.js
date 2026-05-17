const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const app = express();
const PORT = 3000;


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'CRPMS'
});

db.connect((err) => {
  if (err) {
    console.log('database connection failed', err);
    return;
  }
  console.log('database connected well👌👌')
})
app.get('/', (req, res) => {
  res.send('welcome to home page');
});
app.post('/registration', async (req, res) => {
  const { user_name, password } = req.body;


  const checkSql = "SELECT * FROM users WHERE user_name = ?";

  db.query(checkSql, [user_name], async (err, data) => {
    if (err) return res.status(500).json(err);

    if (data.length > 0) {
      return res.status(400).send('Username already exists');
    }


    const hashedpassword = await bcrypt.hash(password, 10);
    const insertSql = "INSERT INTO users (user_name, password) VALUES (?, ?)";

    db.query(insertSql, [user_name, hashedpassword], (err, result) => {
      if (err) return res.status(500).json(err);
      res.send('Data inserted successfully');
    });
  });
});

app.get('/services', (req, res) => {
  const sql = "SELECT * FROM services";
  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json(err);
    }
    res.json(result);
  })
});
app.get('/cars', (req, res) => {
  const sql = "SELECT * FROM car";
  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json(err);
    }
    res.json(result);
  })
});
app.post('/login', (req, res) => {
  const { user_name, password } = req.body;

  const sql = "SELECT * FROM users WHERE user_name = ?";

  db.query(sql, [user_name], async (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }


    if (result.length === 0) {
      return res.json({
        success: false,
        message: 'User not found'
      });
    }

    const user = result[0];


    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      res.json({
        success: true,
        message: 'Login successful',
        user: user
      });
    } else {
      res.json({
        success: false,
        message: 'Wrong password'
      });
    }
  });
});
app.post('/addcar', (req, res) => {
  const { plateNumber,
    type,
    model,
    driver_phone,
    manufactured_year,
    mechanic_name,
    user_id
  } = req.body;
  const sql = "INSERT INTO car (plateNumber, type, model, driver_phone, manufactured_year, mechanic_name) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(sql, [plateNumber, type, model, driver_phone, manufactured_year, mechanic_name], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json({ message: "Car added successfully" });
  });
});
app.post('/servicesrecord', (req, res) => {
  const { serviceCode, serviceDate, plateNumber } = req.body;

  const sql = `
    INSERT INTO servicesRecord (serviceDate,serviceCode,plateNumber)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [serviceDate, serviceCode, plateNumber], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      success: true,
      message: "Service recorded"
    });
  });
});
app.delete("/deletecar/:plateNumber", (req, res) => {

  const plateNumber = req.params.plateNumber;

  // DELETE PAYMENTS FIRST
  const deletePayments = `
    DELETE p
    FROM payment p
    JOIN servicesrecord sr
    ON p.recordNumber = sr.recordNumber
    WHERE sr.plateNumber = ?
  `;

  db.query(deletePayments, [plateNumber], (err) => {

    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    // DELETE SERVICE RECORDS
    const deleteRecords = `
      DELETE FROM servicesrecord
      WHERE plateNumber = ?
    `;

    db.query(deleteRecords, [plateNumber], (err) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      // DELETE CAR
      const deleteCar = `
        DELETE FROM car
        WHERE plateNumber = ?
      `;

      db.query(deleteCar, [plateNumber], (err, result) => {

        if (err) {
          console.log(err);
          return res.status(500).json(err);
        }

        res.json({
          message: "Car deleted successfully"
        });

      });

    });

  });

});
app.get('/car/:plateNumber', (req, res) => {

  const { plateNumber } = req.params;

  const sql = `
    SELECT * FROM car
    WHERE plateNumber = ?
  `;

  db.query(sql, [plateNumber], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result[0]);

  });
});
app.put('/updatecar/:plateNumber', (req, res) => {

  const { plateNumber } = req.params;

  const {
    type,
    model,
    driver_phone,
    manufactured_year,
    mechanic_name,
    user_id
  } = req.body;

  const sql = `
    UPDATE car
    SET
      type = ?,
      model = ?,
      driver_phone = ?,
      manufactured_year = ?,
      mechanic_name = ?,
      user_id = ?
    WHERE plateNumber = ?
  `;

  db.query(
    sql,
    [
      type,
      model,
      driver_phone,
      manufactured_year,
      mechanic_name,
      user_id,
      plateNumber
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Car updated successfully"
      });

    }
  );
});
app.get('/servicesrecord', (req, res) => {

  const sql = `
    SELECT 
      servicesrecord.recordNumber,
      servicesrecord.serviceDate,
      servicesrecord.serviceCode,
      services.serviceName,
      services.servicePrice,
      servicesrecord.plateNumber
    FROM servicesrecord
    JOIN services
    ON servicesrecord.serviceCode = services.serviceCode
  `;

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
});
app.post('/payment', (req, res) => {

  const { amountPaid, paymentDate, recordNumber } = req.body;

  const sql = `
    INSERT INTO payment (amountPaid, paymentDate, recordNumber)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [amountPaid, paymentDate, recordNumber], (err, result) => {

    if (err) return res.status(500).json(err);

    res.json({
      success: true,
      message: "Payment recorded successfully"
    });

  });
});
app.get('/report', (req, res) => {

  const date = req.query.date;

  let sql = `
    SELECT 
      c.plateNumber,
      c.type,
      c.model,
      DATE_FORMAT(sr.serviceDate, '%Y-%m-%d') AS serviceDate,
      sr.serviceCode,
      p.amountPaid,
      DATE_FORMAT(p.paymentDate, '%Y-%m-%d') AS paymentDate
    FROM car c
    JOIN servicesrecord sr 
      ON c.plateNumber = sr.plateNumber
    LEFT JOIN payment p 
      ON sr.recordNumber = p.recordNumber
  `;

  if (date) {
    sql += `
      WHERE DATE(sr.serviceDate) = '${date}'
    `;
  }

  sql += `
    ORDER BY sr.serviceDate DESC
  `;

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    const totalPaid = result.reduce(
      (sum, item) =>
        sum + (Number(item.amountPaid) || 0),
      0
    );

    const carsPaid = result.filter(
      item => item.amountPaid
    ).length;

    res.json({
      report: result,
      totalPaid,
      carsPaid
    });

  });

});

app.post('/addservice', (req, res) => {
  const {
    serviceCode,
    serviceName,
    servicePrice
  } = req.body;


  const sql = `
    INSERT INTO services
    (serviceCode, serviceName, servicePrice)
    VALUES (?, ?, ?)
  `;


  db.query(
    sql,
    [serviceCode, serviceName, servicePrice],
    (err, result) => {

      if (err) {
        console.error(err);

        return res.status(500).json({
          success: false,
          message: "Failed to add service"
        });
      }


      res.json({
        success: true,
        message: "Service added successfully"
      });

    }
  );

});
// GET ALL PAYMENTS (LATEST FIRST)
app.get('/payments', (req, res) => {

  const sql = `
    SELECT
      p.paymentNumber,
      p.amountPaid,
      p.paymentDate,
      p.recordNumber,
      r.serviceCode,
      r.plateNumber,
      r.serviceDate,
      s.serviceName,
      s.servicePrice
    FROM payment p
    LEFT JOIN servicesrecord r ON p.recordNumber = r.recordNumber
    LEFT JOIN services s ON r.serviceCode = s.serviceCode
    ORDER BY p.paymentDate DESC
  `;

  db.query(sql, (err, result) => {

    // ERROR
    if (err) {

      console.error(err);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch payments"
      });

    }

    // SUCCESS
    res.json(result);

  });

});

app.get('/payment/:id', (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT
      p.*, 
      r.recordNumber,
      r.serviceCode,
      r.plateNumber,
      c.model,
      s.serviceName,
      s.servicePrice
    FROM payment p
    JOIN servicesrecord r ON p.recordNumber = r.recordNumber
    LEFT JOIN services s ON r.serviceCode = s.serviceCode
    LEFT JOIN car c ON r.plateNumber = c.plateNumber
    WHERE p.paymentNumber = ?
  `;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json(result[0]);
  });
});

// UPDATE service
app.put("/updateservice/:serviceCode", (req, res) => {
  const { serviceCode } = req.params;
  const { serviceName, servicePrice } = req.body;

  const sql = `
    UPDATE services
    SET serviceName = ?, servicePrice = ?
    WHERE serviceCode = ?
  `;

  db.query(sql, [serviceName, servicePrice, serviceCode], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Update failed" });
    }

    return res.json({ message: "Service updated successfully" });
  });
});

app.delete("/deleteservice/:serviceCode", (req, res) => {
  const serviceCode = req.params.serviceCode;

  const deletePayments = `
    DELETE p
    FROM payment p
    JOIN servicesrecord sr ON p.recordNumber = sr.recordNumber
    WHERE sr.serviceCode = ?
  `;
  const deleteRecords = "DELETE FROM servicesrecord WHERE serviceCode = ?";
  const deleteService = "DELETE FROM services WHERE serviceCode = ?";

  db.query(deletePayments, [serviceCode], (err) => {
    if (err) return res.status(500).json(err);

    db.query(deleteRecords, [serviceCode], (err2) => {
      if (err2) return res.status(500).json(err2);

      db.query(deleteService, [serviceCode], (err3, result) => {
        if (err3) return res.status(500).json(err3);

        return res.json({
          message: "Service deleted successfully"
        });
      });
    });
  });
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});