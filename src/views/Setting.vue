<template>
  <div class="main setting_content main_left">
    <a-button
      class="editable-add-btn "
      style="margin-bottom: 8px;margin-left: 8px;"
      @click="handleAdd"
      >新增工序</a-button
    >
    <a-button
      class="editable-add-btn "
      style="margin-bottom: 8px;margin-left: 450px;"
      @click="Debug"
      >调试模式</a-button
    >
    <a-modal
      title="调试页面"
      v-model:visible="visible"
      :confirm-loading="confirmLoading"
      @ok="handleOk"
    >
      <p>{{ modalText }}</p>
      <a-input-password
        v-model:value="value"
        placeholder="请输入密码"
        v-on:focus="keyboard()"
      />
    </a-modal>
    <a-table
      :columns="columns"
      :data-source="data"
      bordered
      :pagination="false"
      :scroll="{ y: 540 }"
    >
      <template #bodyCell="{ column, text, record }">
        <template v-if="['id'].includes(column.dataIndex)"
          ><div>
            {{ text }}
          </div></template
        >
        <template
          v-if="
            ['setting_name', 'setting_S', 'setting_A', 'Interval'].includes(
              column.dataIndex
            )
          "
        >
          <div>
            <a-input
              v-if="editableData[record.id]"
              v-model:value="editableData[record.id][column.dataIndex]"
              style="margin: -5px 0"
              v-on:focus="keyboard(column.dataIndex, record.id)"
            />
            <template v-else>
              {{ text }}
            </template>
          </div>
        </template>
        <template v-else-if="column.dataIndex === 'setting_status'">
          <div>
            <a-checkbox
              v-if="editableData[record.id]"
              v-model:checked="editableData[record.id][column.dataIndex]"
              >启用</a-checkbox
            >
            <template v-else>
              {{ text == 1 ? "已启用" : "未启用" }}
            </template>
          </div>
        </template>
        <template v-else-if="column.dataIndex === 'operation'">
          <div class="editable-row-operations">
            <template>
              <a-checkbox v-model:checked="checked">Checkbox</a-checkbox>
            </template>
            <span v-if="editableData[record.id]">
              <a-typography-link @click="save(record.id)"
                >保存</a-typography-link
              >
              <a-popconfirm title="确定取消吗?" @confirm="cancel(record.id)">
                <a>取消</a>
              </a-popconfirm>
            </span>
            <span v-else>
              <a-button @click="edit(record.id)">编辑</a-button>
            </span>
            <a-popconfirm
              v-if="data.length"
              title="是否删除?"
              @confirm="onDelete(record.id)"
            >
              <a-button type="primary" danger style="margin-top: 8px;"
                >删除</a-button
              >
            </a-popconfirm>
          </div>
        </template>
      </template>
    </a-table>
  </div>
</template>
<script>
import { cloneDeep } from "lodash-es";
import { defineComponent, reactive, ref } from "vue";
import { useRoute } from "vue-router";
import sq3 from "sqlite3";
import { message } from "ant-design-vue";
import router from "../router";
import { datetime } from "../hooks";
const route = useRoute();
const sqlite3 = sq3.verbose();
const db = new sqlite3.Database("test.db");
const data = ref([]);
function insert_log(data) {
  db.serialize(() => {
    db.run(
      "insert into log values (null,'info',?,?);",
      datetime(),
      data,
      () => {}
    );
  });
}
function insert_sql(pid) {
  db.serialize(() => {
    db.run(
      "insert into setting values (null,'test',1,2,10,1,?);",
      pid,
      (err, res) => {
        if (err) {
          message.error("插入失败:" + err);
          throw err;
        } else {
          return res;
        }
      }
    );
  });
}
function delete_sql(sqlid) {
  db.serialize(() => {
    db.run("delete from setting where id=?;", sqlid, (err, res) => {
      if (err) {
        message.error("删除失败:" + err);
        throw err;
      } else {
        return res;
      }
    });
    db.run(
      "UPDATE sqlite_sequence SET seq = ? WHERE name='setting';",
      sqlid - 1,
      (err, res) => {
        if (err) {
          message.error("查询失败:" + err);
          throw err;
        } else {
          return res;
        }
      }
    );
  });
}
function update_sql(sqldata, id) {
  db.serialize(() => {
    db.run(
      "update setting set setting_name=?,setting_S=?,setting_A=?,Interval=?,setting_status=? where id=?;",
      sqldata.setting_name,
      sqldata.setting_S,
      sqldata.setting_A,
      sqldata.Interval,
      sqldata.setting_status,
      id,
      (err, res) => {
        if (err) {
          message.error("更新失败:" + err);
          throw err;
        } else {
          return res;
        }
      }
    );
  });
}
function select_sql(pid) {
  db.serialize(() => {
    db.all("select * from setting where p_id=?;", pid, (err, res) => {
      if (err) {
        message.error("查询失败:" + err);
        throw err;
      } else {
        data.value = res;
      }
    });
  });
}
const columns = [
  {
    title: "序号",
    dataIndex: "id",
    width: "15%",
  },
  {
    title: "名称",
    dataIndex: "setting_name",
  },
  {
    title: "时间(S)",
    dataIndex: "setting_S",
  },
  {
    title: "电流(A)",
    dataIndex: "setting_A",
  },
  {
    title: "间隔(S)",
    dataIndex: "Interval",
  },
  {
    title: "工作状态",
    dataIndex: "setting_status",
  },
  {
    title: "操作",
    dataIndex: "operation",
    width: 180,
  },
];
export default defineComponent({
  setup() {
    const route = useRoute();
    select_sql(route.query.p_id);
    const editableData = reactive({});
    const keyboard = () => {};
    const edit = (id) => {
      editableData[id] = cloneDeep(
        data.value.filter((item) => id === item.id)[0]
      );
    };
    const save = (id) => {
      Object.assign(
        data.value.filter((item) => id === item.id)[0],
        editableData[id]
      );
      update_sql(editableData[id], id);
      insert_log("修改了工作阶段" + id);
      delete editableData[id];
      return;
    };
    const cancel = (id) => {
      delete editableData[id];
    };
    const handleAdd = () => {
      insert_sql(route.query.p_id);
      // console.log(data.value);
      insert_log(`添加了一个工作阶段`);
      select_sql(route.query.p_id);
    };
    const onDelete = (id) => {
      delete_sql(id);
      insert_log(`删除了一个工作阶段`);
      select_sql(route.query.p_id);
    };
    // Debug
    const modalText = ref("输入密码进入调试页面");
    const value = ref("");
    const visible = ref(false);
    const confirmLoading = ref(false);
    var debuger = false;
    visible.value = false;
    const Debug = () => {
      visible.value = true;
    };
    const handleOk = () => {
      modalText.value = "正在进入，请稍后...";
      if (value.value == "123456") {
        confirmLoading.value = true;
        debuger = true;
        router.push("/debug");
      } else {
        modalText.value = "密码错误，请重新输入";
        // let data='密码错误'
        debuger = false;
      }
      setTimeout(() => {
        if (debuger) {
          visible.value = false;
          confirmLoading.value = false;
        } else {
          confirmLoading.value = false;
        }
      }, 1000);
    };
    return {
      route,
      data,
      select_sql,
      insert_sql,
      delete_sql,
      update_sql,
      insert_log,
      keyboard,
      data,
      columns,
      editingKey: "",
      editableData,
      edit,
      save,
      cancel,
      handleAdd,
      onDelete,
      confirm,
      modalText,
      value,
      visible,
      confirmLoading,
      handleOk,
      debuger,
      Debug,
    };
  },
});
</script>
<style>
.ant-table-cell div {
  text-align: center;
}

.ant-table-thead > tr > th {
  text-align: center;
}
</style>
