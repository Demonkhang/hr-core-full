import{a1 as C}from"./antd-CIvd9SB5.js";function n(t,h=""){return t==null||String(t).trim()===""?h:String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function o(t,h=""){if(!t)return h;const s=C(t);return s.isValid()?s.format("DD/MM/YYYY"):n(t,h)}function k(t){if(!t)return{day:"....",month:"....",year:"........"};const h=C(t);return h.isValid()?{day:h.format("DD"),month:h.format("MM"),year:h.format("YYYY")}:{day:"....",month:"....",year:"........"}}function f(t,h,s){const a=[t,h,s].map(l=>(l||"").trim()).filter(Boolean);return a.length?n(a.join(", ")):""}function V(t){const h=[];return t.hometown&&h.push(`Quê quán: ${n(t.hometown)}`),(t.occupation||t.workplace_or_address)&&h.push(`Nghề nghiệp: ${n(t.occupation||t.workplace_or_address)}`),t.residence&&h.push(`Nơi ở: ${n(t.residence)}`),h.join("<br/>")}function I(t){const h=[];return h.push(`Họ tên: ${n(t.full_name)}`),t.birth_year&&h.push(`Sinh năm: ${n(t.birth_year)}`),t.hometown&&h.push(`Quê quán: ${n(t.hometown)}`),(t.occupation||t.workplace_or_address)&&h.push(`Nghề nghiệp: ${n(t.occupation||t.workplace_or_address)}`),t.residence&&h.push(`Nơi ở: ${n(t.residence)}`),h.join("<br/>")}function j(){return`
    @page Section1 {
      size: 21cm 29.7cm;
      margin: 1.8cm 1.8cm 1.8cm 2.2cm;
    }
    div.Section1 {
      page: Section1;
    }
    body {
      font-family: "Times New Roman", Times, serif;
      font-size: 13pt;
      line-height: 1.35;
      color: #000000;
      margin: 0;
      padding: 0;
    }
    p {
      margin: 3pt 0;
      text-align: justify;
    }
    table {
      border-collapse: collapse;
      width: 100%;
      margin: 4pt 0 8pt 0;
    }
    table.bordered th, table.bordered td {
      border: 1px solid #000000;
      padding: 4pt 6pt;
      font-family: "Times New Roman", Times, serif;
      font-size: 12pt;
      vertical-align: top;
    }
    table.bordered th {
      font-weight: bold;
      text-align: center;
      vertical-align: middle;
    }
    table.no-border td, table.no-border th {
      border: none;
      padding: 2pt 4pt;
      font-family: "Times New Roman", Times, serif;
      font-size: 13pt;
      vertical-align: top;
    }
    .title-main {
      font-size: 16pt;
      font-weight: bold;
      text-align: center;
      text-transform: uppercase;
      margin: 6pt 0;
    }
    .section-heading {
      font-size: 13pt;
      font-weight: bold;
      margin-top: 8pt;
      margin-bottom: 4pt;
    }
    .sub-heading {
      font-size: 13pt;
      font-style: italic;
      margin-top: 4pt;
      margin-bottom: 3pt;
    }
    .photo-box {
      width: 4cm;
      height: 6cm;
      border: 1px solid #000000;
      text-align: center;
      vertical-align: middle;
      font-size: 11pt;
    }
    .cover-box {
      border: 2px double #000000;
      padding: 14pt 18pt;
      margin-bottom: 16pt;
    }
    .dotted-line {
      border-bottom: 1px dotted #000;
      min-height: 18pt;
      margin: 4pt 0;
    }
  `}function K(t){return t?`
      <td class="photo-box" style="width: 4cm; height: 6cm; border: 1px solid #000; text-align: center; vertical-align: middle;">
        <img src="${t.startsWith("http")||t.startsWith("data:")?t:`${window.location.origin}${t}`}" alt="Ảnh 4x6" style="width: 3.8cm; height: 5.6cm; object-fit: cover;" />
      </td>
    `:`
    <td class="photo-box" style="width: 4cm; height: 6cm; border: 1px solid #000; text-align: center; vertical-align: middle;">
      Ảnh màu<br/>(4 x 6 cm)
    </td>
  `}function q(t){var T,_,x,H;const h=k(t.date_of_birth),s=f(t.birthplace_ward,t.birthplace_district,t.birthplace_province),a=f(t.hometown_ward,t.hometown_district,t.hometown_province),l=e=>(t.training_records||[]).filter(p=>(p.training_category||"CHUYEN_MON")===e),d=()=>{const e=l("CHUYEN_MON");return(e.length?e:[{}]).map(c=>`
      <tr>
        <td style="text-align:center;">${n(c.from_period)}</td>
        <td style="text-align:center;">${n(c.to_period)}</td>
        <td>${n(c.school_name)}</td>
        <td>${n(c.major)}</td>
        <td style="text-align:center;">${n(c.training_mode)}</td>
        <td style="text-align:center;">${n(c.degree_certificate)}</td>
      </tr>`).join("")},g=()=>{const e=l("LY_LUAN_CHINH_TRI");return(e.length?e:[{}]).map(c=>`
      <tr>
        <td style="text-align:center;">${n(c.from_period)}</td>
        <td style="text-align:center;">${n(c.to_period)}</td>
        <td>${n(c.school_name)}</td>
        <td style="text-align:center;">${n(c.training_mode)}</td>
        <td style="text-align:center;">${n(c.degree_certificate)}</td>
      </tr>`).join("")},r=e=>{const p=l(e);return(p.length?p:[{}]).map($=>`
      <tr>
        <td style="text-align:center;">${n($.from_period)}</td>
        <td style="text-align:center;">${n($.to_period)}</td>
        <td>${n($.school_name)}</td>
        <td style="text-align:center;">${n($.degree_certificate)}</td>
      </tr>`).join("")},w=()=>{const e=l("NGOAI_NGU");return(e.length?e:[{}]).map(c=>`
      <tr>
        <td style="text-align:center;">${n(c.from_period)}</td>
        <td style="text-align:center;">${n(c.to_period)}</td>
        <td>${n(c.school_name)}</td>
        <td style="text-align:center;">${n(c.major)}</td>
        <td style="text-align:center;">${n(c.degree_certificate)}</td>
        <td style="text-align:center;">${n(c.score_result)}</td>
      </tr>`).join("")},v=((T=t.work_experiences)!=null&&T.length?t.work_experiences:[{}]).map(e=>`
    <tr>
      <td style="text-align:center;">${n(e.from_month_year)}</td>
      <td style="text-align:center;">${n(e.to_month_year)}</td>
      <td>${n([e.organization_name,e.department_name].filter(Boolean).join(" / "))}</td>
      <td>${n(e.position_name)}</td>
    </tr>`).join(""),N=((_=t.rewards)!=null&&_.length?t.rewards:[{}]).map(e=>`
    <tr>
      <td style="text-align:center;">${n(e.reward_year)}</td>
      <td style="text-align:center;">${n(e.professional_rating)}</td>
      <td style="text-align:center;">${n(e.emulation_rating)}</td>
      <td>${n(e.reward_form)}</td>
    </tr>`).join(""),b=((x=t.disciplines)!=null&&x.length?t.disciplines:[{}]).map(e=>`
    <tr>
      <td style="text-align:center;">${n(e.from_month_year||o(e.discipline_date))}</td>
      <td style="text-align:center;">${n(e.to_month_year)}</td>
      <td>${n(e.discipline_form)}</td>
      <td>${n(e.reason)}</td>
      <td>${n(e.issuing_authority)}</td>
    </tr>`).join(""),u=(t.family_relations||[]).filter(e=>e.side_type!=="spouse"),y=(t.family_relations||[]).filter(e=>e.side_type==="spouse"),m=e=>(e.length?e:[{}]).map(c=>`
      <tr>
        <td style="text-align:center; width:15%;">${n(c.relationship_type)}</td>
        <td style="width:22%;">${n(c.full_name)}</td>
        <td style="text-align:center; width:12%;">${n(c.birth_year)}</td>
        <td>${c.full_name?V(c):""}</td>
      </tr>`).join(""),i=((H=t.salary_logs)!=null&&H.length?t.salary_logs:[{}]).map(e=>`
    <tr>
      <td style="text-align:center;">${n(e.from_month_year||(e.effective_date?C(e.effective_date).format("MM/YYYY"):""))}</td>
      <td style="text-align:center;">${n(e.to_month_year)}</td>
      <td style="text-align:center;">${n(e.rank_code)}</td>
      <td style="text-align:center;">${n(e.salary_step)}</td>
      <td style="text-align:center;">${e.coefficient!=null?Number(e.coefficient).toFixed(2):""}</td>
      <td style="text-align:center;">${n(e.position_salary_amount)}</td>
    </tr>`).join("");return`
<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>Sơ yếu lý lịch (Theo TT 06/2023/TT-BNV) - ${n(t.birth_full_name||t.account_full_name)}</title>
  <style>${j()}</style>
</head>
<body>
  <div class="Section1">
    <table class="no-border" style="margin-bottom: 6pt;">
      <tr>
        <td style="width: 68%;">
          Cơ quan quản lý cán bộ, công chức, viên chức: ${n(t.managing_agency_name)}
        </td>
        <td style="width: 32%;">
          Số hiệu: ${n(t.official_file_code||t.cccd_number)}
        </td>
      </tr>
      <tr>
        <td>
          Cơ quan, đơn vị sử dụng cán bộ, công chức, viên chức: ${n(t.using_agency_name||t.work_unit_name||t.department_name)}
        </td>
        <td>
          Mã số định danh: ${n(t.cccd_number||t.official_file_code)}
        </td>
      </tr>
    </table>

    <table class="no-border" style="margin-bottom: 6pt;">
      <tr>
        ${K(t.portrait_url)}
        <td style="padding-left: 14pt; vertical-align: top;">
          <div class="title-main" style="margin-top: 0;">SƠ YẾU LÝ LỊCH</div>
          <p>1) Họ và tên khai sinh (viết chữ in hoa): <strong>${n((t.birth_full_name||t.account_full_name||"").toUpperCase())}</strong> &nbsp;&nbsp;&nbsp;&nbsp; Giới tính: ${n(t.gender)}</p>
          <p>2) Các tên gọi khác: ${n(t.alias_name)}</p>
          <p>3) Sinh ngày: ${h.day} tháng ${h.month} năm ${h.year}</p>
          <p>4) Nơi sinh: ${s}</p>
          <p>5) Quê quán: ${a}</p>
        </td>
      </tr>
    </table>

    <p>6) Dân tộc: ${n(t.ethnicity,"Kinh")} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 7) Tôn giáo: ${n(t.religion,"Không theo tôn giáo nào")}</p>
    <p>8) Số CCCD: ${n(t.cccd_number)} &nbsp;&nbsp;&nbsp;&nbsp; Ngày cấp: ${o(t.cccd_issue_date)} &nbsp;&nbsp;&nbsp;&nbsp; SĐT liên hệ: ${n(t.personal_phone)}</p>
    <p>9) Sổ BHXH: ${n(t.social_insurance_code)} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Số thẻ BHYT: ${n(t.health_insurance_card_no)}</p>
    <p>10) Nơi ở hiện nay: ${n(t.current_address||t.permanent_address)}</p>
    <p>11) Thành phần gia đình xuất thân: ${n(t.family_background)}</p>
    <p>12) Nghề nghiệp trước khi được tuyển dụng: ${n(t.occupation_before_recruitment)}</p>
    <p>13) Ngày được tuyển dụng lần đầu: ${o(t.first_recruitment_date)}; Cơ quan, tổ chức, đơn vị tuyển dụng: ${n(t.recruitment_agency)}</p>
    <p>14) Ngày vào cơ quan hiện công tác: ${o(t.current_agency_join_date)}</p>
    <p>15) Ngày vào Đảng Cộng sản Việt Nam: ${o(t.cpv_probationary_date,"Không có")} &nbsp;&nbsp;&nbsp;&nbsp; Ngày chính thức: ${o(t.cpv_official_date)}</p>
    <p>16) Ngày tham gia tổ chức chính trị-xã hội đầu tiên (ngày vào Đoàn TNCSHCM, Công đoàn, Hội): ${n(t.first_socio_political_org_date)}</p>
    <p>17) Ngày nhập ngũ: ${o(t.enlistment_date,"Không có")} &nbsp;&nbsp;&nbsp;&nbsp; Ngày xuất ngũ: ${o(t.discharge_date)} &nbsp;&nbsp;&nbsp;&nbsp; Quân hàm cao nhất: ${n(t.highest_military_rank)}</p>
    <p>18) Đối tượng chính sách: ${n(t.policy_family_type,"Không có")}</p>
    <p>19) Trình độ giáo dục phổ thông (đã tốt nghiệp lớp mấy/thuộc hệ nào): ${n(t.general_education_level,"12/12")}</p>
    <p>20) Trình độ chuyên môn cao nhất: ${n(t.highest_professional_degree)}</p>
    <p>21) Học hàm: ${n(t.academic_title,"Không có")}</p>
    <p>22) Danh hiệu nhà nước phong tặng: ${n(t.state_honorary_title,"Không có")}</p>
    <p>23) Chức vụ hiện tại: ${n(t.leadership_position,"Không")}</p>
    <p style="padding-left: 18pt;">Ngày bổ nhiệm/phê chuẩn: ${o(t.appointment_date)} &nbsp;&nbsp;&nbsp;&nbsp; Ngày bổ nhiệm lại/phê chuẩn nhiệm kỳ tiếp theo: ${o(t.reappointment_date)}</p>
    <p>24) Được quy hoạch chức danh: ${n(t.planned_position_title,"Không có")}</p>
    <p>25) Chức vụ kiêm nhiệm: ${n(t.concurrent_position,"Không có")}</p>
    <p>26) Chức vụ Đảng hiện tại: ${n(t.cpv_current_position,"Không có")}</p>
    <p>27) Chức vụ Đảng kiêm nhiệm: ${n(t.cpv_concurrent_position,"Không có")}</p>
    <p>28) Công việc chính được giao: ${n(t.main_assigned_duty||t.approved_job_position_name)}</p>
    <p>29) Sở trường công tác: ${n(t.work_forte)} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Công việc làm lâu nhất: ${n(t.longest_held_job)}</p>

    <p class="section-heading">30) Tiền lương</p>
    <p>30.1) Ngạch/chức danh nghề nghiệp: ${n(t.professional_title_name)} ; Mã số: ${n(t.professional_title_code)}</p>
    <p>Ngày bổ nhiệm ngạch/ chức danh nghề nghiệp: ${o(t.title_appointment_date)}</p>
    <p>Bậc lương: ${n(t.salary_step)} &nbsp;&nbsp;&nbsp; Hệ số: ${t.salary_coefficient!=null?Number(t.salary_coefficient).toFixed(2):""} &nbsp;&nbsp;&nbsp; Ngày hưởng: ${o(t.salary_effective_date)}</p>
    <p>Phần trăm hưởng: ${n(t.salary_enjoy_percent,"100")} %; Phụ cấp thâm niên vượt khung: ${n(t.seniority_exceed_percent)} %; Ngày hưởng PCTNVK: ${o(t.seniority_exceed_effective_date)}</p>
    <p>30.2) Phụ cấp chức vụ: ${n(t.leadership_allowance,"không có")} ; Phụ cấp kiêm nhiệm: ${n(t.concurrent_allowance,"0")} ; Phụ cấp khác: ${n(t.other_allowance)}</p>
    <p>30.3) Vị trí việc làm: ${n(t.approved_job_position_name)} &nbsp;&nbsp;&nbsp; Mã số: ${n(t.job_position_code)}</p>
    <p>Bậc lương: ${n(t.job_position_salary_step)} &nbsp;&nbsp;&nbsp; Lương theo mức tiền: ${n(t.job_position_salary_amount)} &nbsp;&nbsp;&nbsp; Ngày hưởng: ${o(t.job_position_effective_date)}</p>
    <p>Phần trăm hưởng: ${n(t.job_position_enjoy_percent)} ; Phụ cấp thâm niên vượt khung: ${n(t.job_position_pctnvk,"không có")} ; Ngày hưởng PCTNVK: ${o(t.job_position_pctnvk_date)}</p>

    <p>31) Tình trạng sức khoẻ: ${n(t.health_classification,"Tốt")}</p>
    <p>Chiều cao: ${t.height_cm!=null?Number(t.height_cm).toFixed(1):""} cm, Cân nặng: ${t.weight_kg!=null?Number(t.weight_kg).toFixed(1):""} kg, Nhóm máu: ${n(t.blood_type,"Chưa có thông tin")}</p>

    <p class="section-heading">32) QUÁ TRÌNH ĐÀO TẠO, BỒI DƯỠNG</p>
    <p class="sub-heading">32.1- Chuyên môn (từ trung cấp trở lên cả trong nước và nước ngoài)</p>
    <table class="bordered">
      <tr>
        <th colspan="2">Tháng/năm</th>
        <th rowspan="2">Tên cơ sở đào tạo</th>
        <th rowspan="2">Chuyên ngành đào tạo</th>
        <th rowspan="2">Hình thức đào tạo</th>
        <th rowspan="2">Văn bằng, trình độ</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      ${d()}
    </table>

    <p class="sub-heading">32.2- Lý luận chính trị</p>
    <table class="bordered">
      <tr>
        <th colspan="2">Tháng/năm</th>
        <th rowspan="2">Tên cơ sở đào tạo</th>
        <th rowspan="2">Hình thức đào tạo</th>
        <th rowspan="2">Văn bằng được cấp</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      ${g()}
    </table>

    <p class="sub-heading">32.3- Bồi dưỡng quản lý nhà nước/ chức danh nghề nghiệp/ nghiệp vụ chuyên ngành</p>
    <table class="bordered">
      <tr>
        <th colspan="2">Tháng/năm</th>
        <th rowspan="2">Tên cơ sở đào tạo</th>
        <th rowspan="2">Chứng chỉ được cấp</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      ${r("BOI_DUONG_QLNN")}
    </table>

    <p class="sub-heading">32.4- Bồi dưỡng kiến thức an ninh, quốc phòng</p>
    <table class="bordered">
      <tr>
        <th colspan="2">Tháng/năm</th>
        <th rowspan="2">Tên cơ sở đào tạo</th>
        <th rowspan="2">Chứng chỉ được cấp</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      ${r("AN_NINH_QUOC_PHONG")}
    </table>

    <p class="sub-heading">32.5- Tin học</p>
    <table class="bordered">
      <tr>
        <th colspan="2">Tháng/năm</th>
        <th rowspan="2">Tên cơ sở đào tạo</th>
        <th rowspan="2">Chứng chỉ được cấp</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      ${r("TIN_HOC")}
    </table>

    <p class="sub-heading">32.6- Ngoại ngữ/ tiếng dân tộc</p>
    <table class="bordered">
      <tr>
        <th colspan="2">Tháng/năm</th>
        <th rowspan="2">Tên cơ sở đào tạo</th>
        <th rowspan="2">Tên ngoại ngữ/ tiếng dân tộc</th>
        <th rowspan="2">Chứng chỉ được cấp</th>
        <th rowspan="2">Điểm số</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      ${w()}
    </table>

    <p class="section-heading">33) TÓM TẮT QUÁ TRÌNH CÔNG TÁC</p>
    <table class="bordered">
      <tr>
        <th colspan="2">Tháng/năm</th>
        <th rowspan="2">Đơn vị công tác (đảng, chính quyền, đoàn thể, tổ chức xã hội)</th>
        <th rowspan="2">Chức danh/ chức vụ</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      ${v}
    </table>

    <p class="section-heading">34) ĐẶC ĐIỂM LỊCH SỬ BẢN THÂN</p>
    <p>34.1- Khai rõ: bị bắt, bị tù (từ ngày tháng năm nào đến ngày tháng năm nào, ở đâu?), đã khai báo cho ai, những vấn đề gì?: ${n(t.political_history_self,"Không")}</p>
    <p class="sub-heading">34.2- Bản thân có làm việc cho chế độ cũ</p>
    <table class="bordered">
      <tr>
        <th colspan="2" style="width:24%;">Tháng/năm</th>
        <th rowspan="2">Chức danh, chức vụ, đơn vị, địa điểm đã làm việc</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      <tr>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
        <td>${n(t.old_regime_work_json)}</td>
      </tr>
    </table>

    <p class="sub-heading">34.3- Tham gia hoặc có quan hệ với các tổ chức chính trị, kinh tế, xã hội … ở nước ngoài</p>
    <table class="bordered">
      <tr>
        <th colspan="2" style="width:24%;">Tháng/năm</th>
        <th rowspan="2">Tên tổ chức, địa chỉ trụ sở, công việc đã làm</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      <tr>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
        <td>${n(t.foreign_relations_history)}</td>
      </tr>
    </table>

    <p class="section-heading">35) KHEN THƯỞNG, KỶ LUẬT</p>
    <p class="sub-heading">35.1- Thành tích thi đua, khen thưởng</p>
    <table class="bordered">
      <tr>
        <th>Năm</th>
        <th>Xếp loại chuyên môn</th>
        <th>Xếp loại thi đua</th>
        <th>Hình thức khen thưởng</th>
      </tr>
      ${N}
    </table>

    <p class="sub-heading">35.2- Kỷ luật Đảng/ hành chính</p>
    <table class="bordered">
      <tr>
        <th colspan="2">Tháng/năm</th>
        <th rowspan="2">Hình thức</th>
        <th rowspan="2">Hành vi vi phạm chính</th>
        <th rowspan="2">Cơ quan quyết định</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      ${b}
    </table>

    <p class="section-heading">36) QUAN HỆ GIA ĐÌNH</p>
    <p class="sub-heading">36.1- Về bản thân: Cha, Mẹ, Vợ (hoặc chồng), các con, anh chị em ruột</p>
    <table class="bordered">
      <tr>
        <th>Mối quan hệ</th>
        <th>Họ và tên</th>
        <th>Năm sinh</th>
        <th>Quê quán, nghề nghiệp, chức danh, chức vụ, đơn vị công tác, học tập, nơi ở (trong, ngoài nước); thành viên các tổ chức chính trị - xã hội (trong, ngoài nước); làm việc cho chế độ cũ, tiền án, tiền sự (nếu có)</th>
      </tr>
      ${m(u)}
    </table>

    <p class="sub-heading">36.2- Cha, Mẹ, anh chị em ruột (bên vợ hoặc chồng)</p>
    <table class="bordered">
      <tr>
        <th>Mối quan hệ</th>
        <th>Họ và tên</th>
        <th>Năm sinh</th>
        <th>Quê quán, nghề nghiệp, chức danh, chức vụ, đơn vị công tác, học tập, nơi ở (trong, ngoài nước); thành viên các tổ chức chính trị - xã hội (trong, ngoài nước); làm việc cho chế độ cũ, tiền án, tiền sự (nếu có)</th>
      </tr>
      ${m(y)}
    </table>

    <p class="section-heading">37) HOÀN CẢNH KINH TẾ GIA ĐÌNH</p>
    <p class="sub-heading">37.1- Quá trình lương của bản thân</p>
    <table class="bordered">
      <tr>
        <th colspan="2">Tháng/năm</th>
        <th rowspan="2">Mã số</th>
        <th rowspan="2">Bậc lương</th>
        <th rowspan="2">Hệ số lương</th>
        <th rowspan="2">Tiền lương theo vị trí việc làm</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      ${i}
    </table>

    <p class="sub-heading">37.2- Các loại phụ cấp khác</p>
    <table class="bordered">
      <tr>
        <th colspan="2">Tháng/năm</th>
        <th rowspan="2">Loại phụ cấp</th>
        <th rowspan="2">Phần trăm hưởng</th>
        <th rowspan="2">Hệ số</th>
        <th rowspan="2">Hình thức hưởng</th>
        <th rowspan="2">Giá trị (đồng)</th>
      </tr>
      <tr>
        <th>Từ</th>
        <th>Đến</th>
      </tr>
      <tr>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
        <td colspan="5">${n(t.other_allowances_log_json)}</td>
      </tr>
    </table>

    <p class="sub-heading">37.3- Nguồn thu nhập chính của gia đình hàng năm</p>
    <p>- Tiền lương: ${n(t.family_income_salary)}</p>
    <p>- Các nguồn khác: ${n(t.family_income_other)}</p>
    <p>- Nhà ở: ${n(t.housing_allocated_info||t.housing_owned_info,"Không có")}</p>
    <p style="padding-left: 16pt;">+ Được cấp, được thuê (loại nhà): ${n(t.housing_allocated_info,"Không có")}</p>
    <p style="padding-left: 16pt;">+ Nhà tự mua, tự xây (loại nhà): ${n(t.housing_owned_info,"Không có")}</p>
    <p>- Đất ở: ${n(t.land_allocated_info||t.land_purchased_info,"Không có")}</p>
    <p style="padding-left: 16pt;">+ Đất được cấp: ${n(t.land_allocated_info)}</p>
    <p style="padding-left: 16pt;">+ Đất tự mua: ${n(t.land_purchased_info)}</p>
    <p>- Đất sản xuất kinh doanh: ${n(t.production_land_info,"Không có")}</p>

    <p class="section-heading">38) NHẬN XÉT, ĐÁNH GIÁ CỦA CƠ QUAN, TỔ CHỨC, ĐƠN VỊ SỬ DỤNG</p>
    <p>${n(t.agency_evaluation_comment,"...........................................................................................................................................................................")}</p>
    <p>...........................................................................................................................................................................</p>

    <table class="no-border" style="margin-top: 16pt; text-align: center;">
      <tr>
        <td style="width: 48%; text-align: center;">
          <strong>Người khai</strong><br/>
          Tôi xin cam đoan những lời khai trên đây là đúng sự thật<br/>
          <em>(Ký tên, ghi rõ họ tên)</em>
          <br/><br/><br/><br/>
          <strong>${n((t.birth_full_name||t.account_full_name||"").toUpperCase())}</strong>
        </td>
        <td style="width: 52%; text-align: center;">
          ……, Ngày……tháng……năm 20……<br/>
          <strong>Xác nhận của cơ quan, đơn vị quản lý<br/>cán bộ, công chức, viên chức</strong><br/>
          <em>(Ký tên, đóng dấu)</em>
        </td>
      </tr>
    </table>
  </div>
</body>
</html>
  `}function S(t){var u,y,m;const h=k(t.date_of_birth),s=f(t.birthplace_ward,t.birthplace_district,t.birthplace_province),a=f(t.hometown_ward,t.hometown_district,t.hometown_province),l=((u=t.training_records)!=null&&u.length?t.training_records:[{}]).map(i=>`
    <tr>
      <td>${n(i.school_name)}</td>
      <td>${n(i.major)}</td>
      <td style="text-align:center;">${n([i.from_period,i.to_period].filter(Boolean).join(" - "))}</td>
      <td style="text-align:center;">${n(i.training_mode)}</td>
      <td style="text-align:center;">${n(i.degree_certificate)}</td>
    </tr>`).join(""),d=[];for(const i of t.training_records||[])d.push({period:[i.from_period,i.to_period].filter(Boolean).join(" - "),desc:[i.school_name,i.major].filter(Boolean).join(", ")});for(const i of t.work_experiences||[])d.push({period:`${i.from_month_year||""} - ${i.to_month_year||"nay"}`,desc:[i.position_name,i.department_name,i.organization_name].filter(Boolean).join(", ")});const g=(d.length?d:[{period:"",desc:""}]).map(i=>`
    <tr>
      <td style="text-align:center; width: 28%;">${n(i.period)}</td>
      <td>${n(i.desc)}</td>
    </tr>`).join(""),r=((y=t.rewards)!=null&&y.length?t.rewards:[{}]).map(i=>`
    <tr>
      <td style="text-align:center; width: 25%;">${n(i.reward_year)}</td>
      <td>${n(i.reward_form)}</td>
      <td style="width: 28%;">${n(i.issuing_authority)}</td>
    </tr>`).join(""),w=((m=t.disciplines)!=null&&m.length?t.disciplines:[{}]).map(i=>`
    <tr>
      <td style="text-align:center; width: 25%;">${n(i.from_month_year||o(i.discipline_date))}</td>
      <td>${n([i.discipline_form,i.reason].filter(Boolean).join(" - "))}</td>
      <td style="width: 28%;">${n(i.issuing_authority)}</td>
    </tr>`).join(""),v=(t.family_relations||[]).filter(i=>i.side_type!=="spouse"),N=(t.family_relations||[]).filter(i=>i.side_type==="spouse"),b=i=>(i.length?i:[{}]).map(_=>`
      <tr>
        <td style="text-align:center; width: 22%;">${n(_.relationship_type)}</td>
        <td>${_.full_name?I(_):""}</td>
      </tr>`).join("");return`
<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>Lý lịch viên chức (Mẫu HS01-VC/BNV) - ${n(t.birth_full_name||t.account_full_name)}</title>
  <style>${j()}</style>
</head>
<body>
  <div class="Section1">
    <p style="font-size: 11pt; font-style: italic; text-align: right; margin-bottom: 6pt;">
      Mẫu HS01-VC/BNV ban hành kèm theo Thông tư số 07/2019/TT-BNV ngày 01/6/2019 của Bộ trưởng Bộ Nội vụ
    </p>

    <div class="cover-box">
      <div style="text-align: center; font-weight: bold; font-size: 13pt;">
        CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br/>
        <span style="text-decoration: underline;">Độc lập - Tự do - Hạnh phúc</span>
      </div>

      <div class="title-main" style="margin: 18pt 0 14pt 0; font-size: 18pt;">LÝ LỊCH VIÊN CHỨC</div>

      <p>Họ và tên khai sinh: <strong>${n((t.birth_full_name||t.account_full_name||"").toUpperCase())}</strong></p>
      <p>Tên gọi khác: ${n(t.alias_name)}</p>
      <p>Ngày, tháng, năm sinh: ${h.day} / ${h.month} / ${h.year} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Giới tính (nam, nữ): ${n(t.gender)}</p>
      <p>Quê quán: ${a}</p>
      <p>Chức danh công tác hiện tại: ${n(t.leadership_position,"Không")}</p>
      <p>Cơ quan, đơn vị quản lý viên chức: ${n(t.managing_agency_name)}</p>
      <p>Đơn vị sử dụng viên chức: ${n(t.using_agency_name||t.work_unit_name||t.department_name)}</p>
      <p>Số hiệu viên chức: ${n(t.official_file_code||t.cccd_number)}</p>
    </div>

    <p class="section-heading">I. SƠ LƯỢC LÝ LỊCH</p>
    <table class="no-border" style="margin-bottom: 6pt;">
      <tr>
        ${K(t.portrait_url)}
        <td style="padding-left: 14pt; vertical-align: top;">
          <p>1) Họ và tên khai sinh (viết chữ in hoa): <strong>${n((t.birth_full_name||t.account_full_name||"").toUpperCase())}</strong></p>
          <p>2) Tên gọi khác: ${n(t.alias_name)}</p>
          <p>3) Sinh ngày: ${h.day} tháng ${h.month} năm ${h.year} &nbsp;&nbsp;&nbsp;&nbsp; Giới tính (nam, nữ): ${n(t.gender)}</p>
          <p>4) Nơi sinh: ${s}</p>
          <p>5) Quê quán: ${a}</p>
          <p>6) Dân tộc: ${n(t.ethnicity,"Kinh")} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 7) Tôn giáo: ${n(t.religion,"Không theo tôn giáo nào")}</p>
        </td>
      </tr>
    </table>

    <p>8) Nơi đăng ký hộ khẩu thường trú: ${n(t.permanent_address||t.current_address)}</p>
    <p>9) Nơi ở hiện nay: ${n(t.current_address||t.permanent_address)}</p>
    <p>10) Nghề nghiệp khi được tuyển dụng: ${n(t.occupation_before_recruitment)}</p>
    <p>11) Ngày tuyển dụng: ${o(t.first_recruitment_date)} &nbsp;&nbsp;&nbsp;&nbsp; Cơ quan, đơn vị tuyển dụng: ${n(t.recruitment_agency)}</p>
    <p>12.1) Chức danh (chức vụ) công tác hiện tại: ${n(t.leadership_position,"Không")}</p>
    <p>12.2) Chức danh (chức vụ) kiêm nhiệm: ${n(t.concurrent_position,"Không có")}</p>
    <p>13) Công việc chính được giao: ${n(t.main_assigned_duty||t.approved_job_position_name)}</p>
    <p>14) Chức danh nghề nghiệp viên chức: ${n(t.professional_title_name)} &nbsp;&nbsp;&nbsp;&nbsp; Mã số: ${n(t.professional_title_code)}</p>
    <p>Bậc lương: ${n(t.salary_step)} &nbsp;&nbsp;&nbsp; Hệ số: ${t.salary_coefficient!=null?Number(t.salary_coefficient).toFixed(2):""} &nbsp;&nbsp;&nbsp; Ngày hưởng: ${o(t.salary_effective_date)} &nbsp;&nbsp;&nbsp; Phụ cấp chức vụ: ${n(t.leadership_allowance,"0")} &nbsp;&nbsp;&nbsp; Phụ cấp khác: ${n(t.other_allowance,"0")}</p>
    <p>15.1- Trình độ giáo dục phổ thông (đã tốt nghiệp lớp mấy/thuộc hệ nào): ${n(t.general_education_level,"12/12")}</p>
    <p>15.2- Trình độ chuyên môn cao nhất: ${n(t.highest_professional_degree)}</p>
    <p>15.3- Lý luận chính trị: ${n(t.political_theory_level)} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 15.4- Quản lý nhà nước: ${n(t.state_management_level)}</p>
    <p>15.5- Trình độ nghiệp vụ theo chuyên ngành: ${n(t.professional_skill_by_major||t.highest_professional_degree)}</p>
    <p>15.6- Ngoại ngữ: ${n(t.foreign_language_level)} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 15.7- Tin học: ${n(t.it_skill_level)}</p>
    <p>16) Ngày vào Đảng Cộng sản Việt Nam: ${o(t.cpv_probationary_date,"Không có")} &nbsp;&nbsp;&nbsp;&nbsp; Ngày chính thức: ${o(t.cpv_official_date)}</p>
    <p>17) Ngày tham gia tổ chức chính trị - xã hội: ${n(t.first_socio_political_org_date)}</p>
    <p>18) Ngày nhập ngũ: ${o(t.enlistment_date,"Không có")} &nbsp;&nbsp;&nbsp;&nbsp; Ngày xuất ngũ: ${o(t.discharge_date)} &nbsp;&nbsp;&nbsp;&nbsp; Quân hàm cao nhất: ${n(t.highest_military_rank)}</p>
    <p>19.1) Danh hiệu được phong tặng cao nhất: ${n(t.state_honorary_title,"Không có")}</p>
    <p>19.2) Hàm học được phong (Giáo sư, Phó giáo sư): ${n(t.academic_title,"Không có")}</p>
    <p>20) Sở trường công tác: ${n(t.work_forte)}</p>
    <p>21) Tình trạng sức khoẻ: ${n(t.health_classification,"Tốt")} &nbsp;&nbsp;&nbsp; Chiều cao: ${t.height_cm!=null?Number(t.height_cm).toFixed(1):""} cm &nbsp;&nbsp;&nbsp; Cân nặng: ${t.weight_kg!=null?Number(t.weight_kg).toFixed(1):""} kg &nbsp;&nbsp;&nbsp; Nhóm máu: ${n(t.blood_type,"Chưa có thông tin")}</p>
    <p>22) Là thương binh hạng: ${n(t.wounded_soldier_class,"Không có")} &nbsp;&nbsp;&nbsp;&nbsp; Là con gia đình chính sách: ${n(t.policy_family_type,"Không có")}</p>
    <p>23) Số chứng minh nhân dân / CCCD: ${n(t.cccd_number)} &nbsp;&nbsp;&nbsp;&nbsp; Ngày cấp: ${o(t.cccd_issue_date)} &nbsp;&nbsp;&nbsp;&nbsp; 24) Sổ BHXH: ${n(t.social_insurance_code)}</p>

    <p class="section-heading">II. QUÁ TRÌNH ĐÀO TẠO, BỒI DƯỠNG VỀ CHUYÊN MÔN, NGHIỆP VỤ, LÝ LUẬN CHÍNH TRỊ, NGOẠI NGỮ, TIN HỌC</p>
    <table class="bordered">
      <tr>
        <th>Tên trường</th>
        <th>Chuyên ngành đào tạo, bồi dưỡng</th>
        <th>Từ tháng, năm - Đến tháng, năm</th>
        <th>Hình thức đào tạo</th>
        <th>Văn bằng, chứng chỉ</th>
      </tr>
      ${l}
    </table>
    <p style="font-size: 11pt; font-style: italic;">
      Ghi chú: 1. Hình thức đào tạo, bồi dưỡng: Chính quy, tại chức, chuyên tu, từ xa, liên thông... 2. Văn bằng, chứng chỉ: TSKH, TS, Thạc sĩ, Cử nhân, Kỹ sư, Cao đẳng, Trung cấp, Sơ cấp...
    </p>

    <p class="section-heading">III. ĐẶC ĐIỂM LỊCH SỬ BẢN THÂN</p>
    <table class="bordered">
      <tr>
        <th>Từ tháng, năm đến tháng, năm</th>
        <th>Đặc điểm lịch sử</th>
      </tr>
      ${g}
    </table>

    <p class="section-heading">IV. KHEN THƯỞNG</p>
    <table class="bordered">
      <tr>
        <th>Ngày, tháng, năm</th>
        <th>Nội dung và hình thức khen thưởng</th>
        <th>Cấp quyết định</th>
      </tr>
      ${r}
    </table>

    <p class="section-heading">V. KỶ LUẬT</p>
    <table class="bordered">
      <tr>
        <th>Ngày, tháng, năm</th>
        <th>Lý do và hình thức kỷ luật</th>
        <th>Cấp quyết định</th>
      </tr>
      ${w}
    </table>

    <p class="section-heading">VI. QUAN HỆ GIA ĐÌNH</p>
    <p class="sub-heading">1) Về bản thân: Cha, Mẹ, Vợ (hoặc chồng), các con và anh chị em ruột</p>
    <table class="bordered">
      <tr>
        <th>Mối quan hệ</th>
        <th>Họ tên, năm sinh, quê quán, nghề nghiệp, đặc điểm lịch sử (có bị bắt, bị tù, làm việc trong chế độ cũ, nguỵ quân, nguỵ quyền không); hiện đang làm gì (ghi rõ chức vụ hoặc chức danh nếu có, tên và địa chỉ cơ quan, đơn vị công tác ở trong hoặc ngoài nước), nơi cư trú.</th>
      </tr>
      ${b(v)}
    </table>

    <p class="sub-heading">2) Về bên Vợ hoặc Chồng: Cha, Mẹ và anh chị em ruột</p>
    <table class="bordered">
      <tr>
        <th>Mối quan hệ</th>
        <th>Họ tên, năm sinh, quê quán, nghề nghiệp, đặc điểm lịch sử (có bị bắt, bị tù, làm việc trong chế độ cũ, nguỵ quân, nguỵ quyền không); hiện đang làm gì (ghi rõ chức vụ hoặc chức danh nếu có, tên và địa chỉ cơ quan, đơn vị công tác ở trong hoặc ngoài nước), nơi cư trú.</th>
      </tr>
      ${b(N)}
    </table>

    <p class="section-heading">VII. TỰ NHẬN XÉT, ĐÁNH GIÁ</p>
    <p style="font-style: italic; font-size: 12pt;">(Về phẩm chất chính trị, đạo đức, lối sống, ý thức kỷ luật, năng lực và sở trường công tác,...)</p>
    <p>${n(t.self_assessment_comment,"...........................................................................................................................................................................")}</p>

    <table class="bordered" style="margin-top: 14pt;">
      <tr>
        <td style="width: 48%; text-align: center;">
          <strong>Người khai</strong><br/>
          Tôi xin cam đoan về những lời khai trong quyển lý lịch này là đúng sự thật và chịu trách nhiệm trước pháp luật về những lời khai đó.<br/>
          ……, Ngày……tháng……năm 20……<br/>
          <em>(Ký tên, ghi rõ họ tên)</em>
          <br/><br/><br/><br/>
          <strong>${n((t.birth_full_name||t.account_full_name||"").toUpperCase())}</strong>
        </td>
        <td style="width: 52%; text-align: center;">
          <strong>Xác nhận của đơn vị</strong><br/>
          Bản lý lịch này do viên chức: <strong>${n((t.birth_full_name||t.account_full_name||"").toUpperCase())}</strong><br/>
          tự khai tại ....................................................<br/>
          Đơn vị xác nhận là đúng sự thật.<br/>
          ……, Ngày……tháng……năm 20……<br/>
          <strong>Thủ trưởng đơn vị sử dụng viên chức</strong><br/>
          <em>(Ký tên, đóng dấu)</em>
          <br/><br/><br/>
        </td>
      </tr>
    </table>
    <p style="font-size: 11pt; font-style: italic;">
      Ghi chú: Quyển lý lịch này sau khi viên chức kê khai phải được thẩm tra, xác minh và xác nhận của đơn vị sử dụng viên chức; đồng thời phải đóng dấu giáp lai ở tất cả các trang.
    </p>
  </div>
</body>
</html>
  `}function M(t,h){const s=h==="tt06"?q(t):S(t),a=window.open("","_blank","width=960,height=850");if(!a){window.print();return}a.document.open(),a.document.write(s),a.document.close(),a.focus(),setTimeout(()=>{a.print()},350)}function L(t,h){const s=h==="tt06"?q(t):S(t),a=(t.birth_full_name||t.account_full_name||"Vien_chuc").trim().replace(/\s+/g,"_"),l=h==="tt06"?`So_yeu_ly_lich_(theo_TT06_2023_TT-BNV)_${a}.doc`:`Ly_lich_vien_chuc_(Mau_HS01_theo_TT_07_2019_TT-BNV)_${a}.doc`,d=new Blob(["\uFEFF",s],{type:"application/msword;charset=utf-8"}),g=URL.createObjectURL(d),r=document.createElement("a");r.href=g,r.download=l,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(g)}export{L as d,M as p};
