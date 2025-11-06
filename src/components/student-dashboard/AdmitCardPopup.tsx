'use client';
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UploadCloud, Loader2, X, CheckCircle, Clock, Shield, FileCheck } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

// --- Mock Data ---
const MOCK_SETTINGS = {
  enable_admit_card_upload: true,
  enable_other_id_upload: true,
  accepted_id_types: 'Aadhar Card, PAN Card, Driver License, Passport, Voter ID',
  popup_duration: 0, // 0 means no auto-close
  allow_student_close: true,
  require_verification: true
};

const MOCK_STUDENT = {
  id: 'student_123',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  admit_card: null,
  other_id: null
};

// Mock upload simulation
const simulateUpload = (): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`https://example.com/upload/${Date.now()}`);
    }, 2000);
  });
};

interface AdmitCardPopupProps {
  onUploadSuccess?: (field: 'admitCard' | 'otherId', data: any) => void;
  onClose?: () => void;
}

const AdmitCardPopup: React.FC<AdmitCardPopupProps> = ({ 
  onUploadSuccess = () => {}, 
  onClose = () => {} 
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isUploading, setIsUploading] = useState<'admitCard' | 'otherId' | false>(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [selectedIdType, setSelectedIdType] = useState<string>('');
  const [student, setStudent] = useState(MOCK_STUDENT);

  // Simulate auto-close if duration is set
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (MOCK_SETTINGS.popup_duration > 0 && MOCK_SETTINGS.allow_student_close) {
      timer = setTimeout(() => setIsVisible(false), MOCK_SETTINGS.popup_duration * 1000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Mock update function
  const updateStudentData = (field: 'admitCard' | 'otherId', payload: any) => {
    setStudent(prev => ({
      ...prev,
      [field === 'admitCard' ? 'admit_card' : 'other_id']: payload
    }));
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    idType: string,
    uploadField: 'admitCard' | 'otherId'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validation
    const MAX_SIZE_BYTES = 5 * 1024 * 1024;
    const ALLOWED_MIME = ['image/jpeg', 'image/png', 'application/pdf'];
    
    if (file.size > MAX_SIZE_BYTES) {
      setError('File too large. Max 5MB allowed.');
      return;
    }
    
    if (!ALLOWED_MIME.includes(file.type)) {
      setError('Invalid file type. Only JPG, PNG, or PDF are allowed.');
      return;
    }

    setIsUploading(uploadField);
    setError(null);
    setUploadProgress(0);

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      const downloadURL = await simulateUpload();
      const submittedAt = new Date().toISOString();

      const payload =
        uploadField === 'otherId'
          ? { 
              url: downloadURL, 
              status: 'pending', 
              submittedAt, 
              type: idType,
              fileName: file.name,
              fileSize: file.size
            }
          : { 
              url: downloadURL, 
              status: 'pending', 
              submittedAt,
              fileName: file.name,
              fileSize: file.size
            };

      updateStudentData(uploadField, payload);
      setUploadProgress(100);

      setTimeout(() => {
        onUploadSuccess(uploadField, payload);
      }, 500);

    } catch (err: any) {
      console.error('Upload error:', err);
      setError(err?.message ?? 'Failed to upload file. Please try again.');
    } finally {
      clearInterval(progressInterval);
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
      }, 1000);
      e.target.value = '';
    }
  };

  const otherIdOptions = MOCK_SETTINGS.accepted_id_types
    ?.split(',')
    .map((s: string) => s.trim())
    .filter(Boolean) || [];

  const admitCardStatus = student.admit_card?.status;
  const otherIdStatus = student.other_id?.status;
  const otherIdTypeApproved = student.other_id?.type;

  const shouldShowAdmitCard = 
    MOCK_SETTINGS.enable_admit_card_upload && admitCardStatus !== 'approved';
  const shouldShowOtherId = 
    MOCK_SETTINGS.enable_other_id_upload && otherIdStatus !== 'approved';

  if (!isVisible || (!shouldShowAdmitCard && !shouldShowOtherId)) return null;

  const handleClose = () => {
    setIsVisible(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
      <Card className="w-full max-w-md relative border-0 shadow-2xl">
        {/* Header with gradient */}
        <div className="bg-linear-to-r from-blue-600 to-indigo-700 text-white rounded-t-lg">
          <CardHeader className="text-center pb-4">
            <div className="flex justify-center mb-3">
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <Shield className="h-8 w-8" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">Verification Required</CardTitle>
            <CardDescription className="text-blue-100 text-lg mt-2">
              Complete your profile to access all features
            </CardDescription>
          </CardHeader>
        </div>

        {MOCK_SETTINGS.allow_student_close && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20 hover:text-white"
            onClick={handleClose}
          >
            <X className="h-5 w-5" />
          </Button>
        )}

        <CardContent className="p-6 space-y-6">
          {/* Student Info */}
          <div className="text-center p-4 bg-slate-50 rounded-lg border">
            <p className="font-semibold text-slate-900">{student.name}</p>
            <p className="text-sm text-slate-600">{student.email}</p>
            <Badge variant="secondary" className="mt-2">
              Verification Pending
            </Badge>
          </div>

          {/* Admit Card Section */}
          {MOCK_SETTINGS.enable_admit_card_upload && (
            <div className="p-4 border-2 border-dashed border-slate-200 rounded-xl space-y-4 hover:border-blue-300 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileCheck className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900">Admit Card</h4>
                  <p className="text-sm text-slate-600">Upload your exam admit card</p>
                </div>
                {admitCardStatus === 'approved' && (
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                    Verified
                  </Badge>
                )}
              </div>

              {admitCardStatus === 'approved' ? (
                <Alert className="bg-green-50 border-green-200">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertTitle className="text-green-800">Approved!</AlertTitle>
                  <AlertDescription className="text-green-700">
                    Your admit card has been verified.
                  </AlertDescription>
                </Alert>
              ) : admitCardStatus === 'pending' ? (
                <Alert className="bg-yellow-50 border-yellow-200">
                  <Clock className="h-4 w-4 text-yellow-600" />
                  <AlertTitle className="text-yellow-800">Under Review</AlertTitle>
                  <AlertDescription className="text-yellow-700">
                    Your admit card is being verified. This usually takes 24-48 hours.
                  </AlertDescription>
                </Alert>
              ) : (
                <>
                  <Button 
                    asChild 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    disabled={isUploading === 'admitCard'}
                  >
                    <label htmlFor="admit-card-upload" className="cursor-pointer flex items-center justify-center">
                      {isUploading === 'admitCard' ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <UploadCloud className="mr-2 h-4 w-4" />
                      )}
                      {isUploading === 'admitCard' ? 'Uploading...' : 'Upload Admit Card'}
                    </label>
                  </Button>
                  
                  {isUploading === 'admitCard' && (
                    <Progress value={uploadProgress} className="w-full h-2" />
                  )}
                  
                  <input
                    id="admit-card-upload"
                    type="file"
                    accept="image/*,application/pdf"
                    className="sr-only"
                    onChange={(e) => handleFileUpload(e, 'Admit Card', 'admitCard')}
                    disabled={isUploading === 'admitCard'}
                  />
                </>
              )}
            </div>
          )}

          {/* Other ID Section */}
          {MOCK_SETTINGS.enable_other_id_upload && (
            <div className="p-4 border-2 border-dashed border-slate-200 rounded-xl space-y-4 hover:border-purple-300 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Shield className="h-5 w-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900">Government ID</h4>
                  <p className="text-sm text-slate-600">Upload any valid government ID</p>
                </div>
                {otherIdStatus === 'approved' && (
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                    Verified
                  </Badge>
                )}
              </div>

              {otherIdStatus === 'approved' ? (
                <Alert className="bg-green-50 border-green-200">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertTitle className="text-green-800">
                    {otherIdTypeApproved} Approved!
                  </AlertTitle>
                  <AlertDescription className="text-green-700">
                    Your {otherIdTypeApproved?.toLowerCase()} has been verified.
                  </AlertDescription>
                </Alert>
              ) : otherIdStatus === 'pending' ? (
                <Alert className="bg-yellow-50 border-yellow-200">
                  <Clock className="h-4 w-4 text-yellow-600" />
                  <AlertTitle className="text-yellow-800">Under Review</AlertTitle>
                  <AlertDescription className="text-yellow-700">
                    Your ID is being verified. This usually takes 24-48 hours.
                  </AlertDescription>
                </Alert>
              ) : (
                <>
                  <Select value={selectedIdType} onValueChange={setSelectedIdType}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select ID Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {otherIdOptions.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Button
                    asChild
                    className="w-full bg-purple-600 hover:bg-purple-700"
                    disabled={isUploading === 'otherId' || !selectedIdType}
                  >
                    <label
                      htmlFor="other-id-upload"
                      className="cursor-pointer flex items-center justify-center"
                    >
                      {isUploading === 'otherId' ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <UploadCloud className="mr-2 h-4 w-4" />
                      )}
                      {isUploading === 'otherId' ? 'Uploading...' : `Upload ${selectedIdType}`}
                    </label>
                  </Button>

                  {isUploading === 'otherId' && (
                    <Progress value={uploadProgress} className="w-full h-2" />
                  )}

                  <input
                    id="other-id-upload"
                    type="file"
                    accept="image/*,application/pdf"
                    className="sr-only"
                    onChange={(e) => handleFileUpload(e, selectedIdType, 'otherId')}
                    disabled={isUploading === 'otherId' || !selectedIdType}
                  />
                </>
              )}
            </div>
          )}

          {error && (
            <Alert variant="destructive" className="animate-in slide-in-from-top duration-300">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Footer Info */}
          <div className="text-center space-y-2">
            <p className="text-xs text-slate-500 flex items-center justify-center gap-1">
              <Shield className="h-3 w-3" />
              Your documents are securely encrypted
            </p>
            <p className="text-xs text-slate-500">
              Supported formats: JPG, PNG, PDF • Max size: 5MB
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdmitCardPopup;