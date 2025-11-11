import sq3 from "sqlite3";
const sqlite3 = sq3.verbose();
const db = new sqlite3.Database("test.db");
function pool() {
  console.log("test.db");
  db.serialize(() => {
    db.run(
      "CREATE TABLE status (statusid   INTEGER   PRIMARY KEY AUTOINCREMENT NOT NULL,statusname CHAR (20) NOT NULL,status CHAR (8));",
      () => {
        console.log("create status success");
      }
    );
    db.run(
      "CREATE TABLE setting (id INTEGER PRIMARY KEY AUTOINCREMENT,setting_name CHAR (100) NOT NULL DEFAULT ('工作阶段'),setting_S INT (6) NOT NULL DEFAULT (60),setting_A INT (3) NOT NULL DEFAULT (10),Interval INT (3) NOT NULL DEFAULT (10),setting_status INT (3) NOT NULL DEFAULT (1),p_id INT (3)NOT NULL DEFAULT(1));",
      () => {
        console.log("create setting success");
      }
    );
    db.run(
      "CREATE TABLE production (id INTEGER PRIMARY KEY AUTOINCREMENT,p_name CHAR (100) NOT NULL DEFAULT ('工件'),p_status INT (3) NOT NULL DEFAULT (1));",
      () => {
        console.log("create production success");
      }
    );
    db.run(
      "CREATE TABLE workdataI (id INTEGER PRIMARY KEY AUTOINCREMENT,datatime DATETIME NOT NULL,datacontent TEXT (20) NOT NULL);",
      () => {
        console.log("create workdata success");
      }
    );
    db.run(
      "CREATE TABLE workdataV (id INTEGER PRIMARY KEY AUTOINCREMENT,datatime DATETIME NOT NULL,datacontent TEXT (20) NOT NULL);",
      () => {
        console.log("create workdata success");
      }
    );
    db.run(
      "CREATE TABLE log (Logid  INTEGER  PRIMARY KEY AUTOINCREMENT,Logtype CHAR (16) NOT NULL DEFAULT info, Logtime DATETIME  NOT NULL DEFAULT (0 - 0 - 0),Log TEXT NOT NULL DEFAULT test);",
      () => {
        console.log("create log success");
      }
    );
    db.run(
      "CREATE TABLE about (About TEXT (100) NOT NULL DEFAULT 关于我们);",
      () => {
        console.log("create about success");
      }
    );

    db.all("SELECT * FROM setting;", (err, res) => {
      if (err) {
        console.log(err);
      } else if (res.length == 0) {
        console.log("setting is empty");
        db.run(
          "insert into setting values(null,null,null,null,null,null,null);",
          () => {
            console.log("insert setting success");
          }
        );
      }
    });
    db.all("SELECT * FROM production;", (err, res) => {
      if (err) {
        console.log(err);
      } else if (res.length == 0) {
        console.log("production is empty");
        db.run("insert into production values(null,'工件',1);", () => {
          console.log("insert production success");
        });
      }
    });
    db.all("SELECT * FROM status;", (err, res) => {
      if (err) {
        console.log(err);
      } else if (res.length == 0) {
        console.log("status is empty");
        db.run("insert into status values(1,'电源','OFF');", () => {
          console.log("insert status 电源 success");
          db.run("insert into status values(2,'机械泵','OFF');", () => {
            console.log("insert status 机械泵 success");
          });
          db.run("insert into status values(3,'主阀','OFF');", () => {
            console.log("insert status 主阀 success");
          });
          db.run("insert into status values(4,'下预抽阀','OFF');", () => {
            console.log("insert status 下预抽阀 success");
          });
          db.run("insert into status values(5,'上预抽阀','OFF');", () => {
            console.log("insert status 上预抽阀 success");
          });
          db.run("insert into status values(6,'放气阀','OFF');", () => {
            console.log("insert status 放气阀 success");
          });
          db.run("insert into status values(7,'分子泵','OFF');", () => {
            console.log("insert status 分子泵 success");
          });
          db.run("insert into status values(8,'手动','OFF');", () => {
            console.log("insert status 手动 success");
          });
          db.run("insert into status values(9,'电流','OFF');", () => {
            console.log("insert status 电流 success");
          });
          db.run("insert into status values(10,'蜂鸣器','OFF');", () => {
            console.log("insert status 蜂鸣器 success");
          });
        });
      } else {
        db.run(
          "update status set status='OFF' where statusname='电源';",
          () => {
            console.log("insert status 蜂鸣器 success");
          }
        );
      }
    });
    db.all("SELECT * FROM log;", (err, res) => {
      if (err) {
        console.log(err);
      } else if (res.length == 0) {
        console.log("log is empty");
        db.run(
          "insert into log values(null,'warning',?,'start success');",
          datetime(),
          () => {
            console.log(datetime());
            console.log("insert log success");
          }
        );
      }
    });
    db.all("SELECT * FROM about;", (err, res) => {
      if (err) {
        console.log(err);
      } else if (res.length == 0) {
        console.log("about is empty");
        db.run("INSERT INTO about (About) VALUES ('关于我们');", () => {
          console.log("insert about success");
        });
      }
    });
  });
}
function datetime() {
  var date = new Date();
  var year = date.getFullYear();
  var month = date.getMonth() + 1;
  var day = date.getDate();
  var Hours = date.getHours();
  var Minutes = date.getMinutes();
  var Seconds = date.getSeconds();
  if (month < 10) {
    month = "0" + month;
  }
  if (day < 10) {
    day = "0" + day;
  }
  if (Hours < 10) {
    Hours = "0" + Hours;
  }
  if (Minutes < 10) {
    Minutes = "0" + Minutes;
  }
  if (Seconds < 10) {
    Seconds = "0" + Seconds;
  }
  var s_createtime =
    year +
    "-" +
    month +
    "-" +
    day +
    " " +
    Hours +
    ":" +
    Minutes +
    ":" +
    Seconds;
  return s_createtime;
}

export { pool, datetime };
